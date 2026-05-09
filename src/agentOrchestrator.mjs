import { createAgentWallet } from './agentWallet.mjs';
import { payAgent } from './agentPayment.mjs';
import { saveWallets, loadWallets } from './walletStore.mjs';
import { v4 as uuidv4 } from 'uuid';

async function simulateTask(agentName, task) {
  console.log(`\n  🤖 [${agentName}] Working on: "${task}"`);
  await new Promise(r => setTimeout(r, 1200));
  return { agentName, task, result: `✓ ${task} — done by ${agentName}` };
}

async function safePayAgent(params) {
  try {
    const tx = await payAgent(params);
    console.log(`  ✅ Payment sent! TX ID: ${tx?.id}`);
    console.log(`  💸 ${params.amountUSDC} USDC → ${params.toAddress}`);
  } catch (e) {
    const msg = e?.response?.data?.message || e.message;
    if (msg.includes('insufficient')) {
      console.log(`  ⚠️  Fund this address at https://faucet.circle.com (Arc Testnet):`);
      console.log(`  📋 ${params.fromWalletAddress}`);
      console.log(`  💸 Needs: ${params.amountUSDC} USDC`);
    } else {
      console.error('  ❌ Payment error:', msg);
    }
  }
}

export async function runNexusPayDemo() {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║        NexusPay Demo v1.0            ║');
  console.log('║  Autonomous Agent Payment Network    ║');
  console.log('╚══════════════════════════════════════╝');

  // Load existing wallets or create new ones
  let wallets = loadWallets();

  if (wallets) {
    console.log('\n♻️  Reusing existing agent wallets...');
    console.log(`  Orchestrator : ${wallets.orchestrator.address}`);
    console.log(`  DataAgent    : ${wallets.dataAgent.address}`);
    console.log(`  Summarizer   : ${wallets.summaryAgent.address}`);
  } else {
    console.log('\n━━━ Spawning Agents (first time) ━━━');
    const orchestrator = await createAgentWallet(uuidv4(), 'Orchestrator');
    const dataAgent    = await createAgentWallet(uuidv4(), 'DataCollector');
    const summaryAgent = await createAgentWallet(uuidv4(), 'Summarizer');
    wallets = { orchestrator, dataAgent, summaryAgent };
    saveWallets(wallets);
    console.log('\n✅ Wallets created and saved to nexuspay-wallets.json');
  }

  const { orchestrator, dataAgent, summaryAgent } = wallets;

  // Tasks
  console.log('\n━━━ Task Execution ━━━');
  const t1 = await simulateTask('DataCollector', 'Fetch USDC on-chain volume');
  const t2 = await simulateTask('Summarizer', 'Summarize findings into brief');
  console.log(`\n  ${t1.result}`);
  console.log(`  ${t2.result}`);

  // Payments
  console.log('\n━━━ Settling Payments ━━━');
  await safePayAgent({
    fromWalletAddress: orchestrator.address,
    toAddress: dataAgent.address,
    amountUSDC: '0.50',
    taskDescription: t1.task,
    blockchain: orchestrator.blockchain,
  });

  await safePayAgent({
    fromWalletAddress: orchestrator.address,
    toAddress: summaryAgent.address,
    amountUSDC: '0.25',
    taskDescription: t2.task,
    blockchain: orchestrator.blockchain,
  });

  console.log('\n━━━ Session Complete ━━━');
  console.log(`  Orchestrator : ${orchestrator.address}`);
  console.log(`  DataAgent    : ${dataAgent.address}`);
  console.log(`  Summarizer   : ${summaryAgent.address}`);
  console.log(`  Total Paid   : 0.75 USDC`);
  console.log(`  Chain        : ARC-TESTNET`);
  console.log('\n✅ NexusPay demo complete!');
  console.log('🔗 View wallets: https://console.circle.com\n');

  return wallets;
}
