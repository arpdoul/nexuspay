import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
import { v4 as uuidv4 } from 'uuid';
import 'dotenv/config';

const ARC_USDC = '0x3600000000000000000000000000000000000000';

function getClient() {
  return initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
  });
}

export async function payAgent({ fromWalletAddress, toAddress, amountUSDC, taskDescription, blockchain }) {
  const client = getClient();
  console.log(`\n[NexusPay] Paying ${amountUSDC} USDC → ${toAddress}`);
  console.log(`  Task: ${taskDescription}`);

  const res = await client.createTransaction({
    idempotencyKey: uuidv4(),
    walletAddress: fromWalletAddress,
    blockchain: blockchain || 'ARC-TESTNET',
    destinationAddress: toAddress,
    tokenAddress: ARC_USDC,
    amounts: [amountUSDC],
    fee: { type: 'level', config: { feeLevel: 'MEDIUM' } },
  });

  const tx = res.data;
  console.log(`[NexusPay] TX ID: ${tx?.id} | State: ${tx?.state}`);
  return tx;
}
