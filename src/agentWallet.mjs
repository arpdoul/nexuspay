import { initiateDeveloperControlledWalletsClient } from '@circle-fin/developer-controlled-wallets';
import 'dotenv/config';

function getClient() {
  return initiateDeveloperControlledWalletsClient({
    apiKey: process.env.CIRCLE_API_KEY,
    entitySecret: process.env.CIRCLE_ENTITY_SECRET,
  });
}

export async function createAgentWallet(agentId, agentName) {
  const client = getClient();
  console.log(`\n[NexusPay] Creating wallet for agent: ${agentName}`);

  const wsRes = await client.createWalletSet({ name: `NexusPay-${agentName}` });
  const walletSetId = wsRes.data?.walletSet?.id;
  if (!walletSetId) throw new Error('WalletSet creation returned no ID');
  console.log(`[NexusPay] WalletSet ID: ${walletSetId}`);

  const wRes = await client.createWallets({
    walletSetId,
    blockchains: ['ARC-TESTNET'],
    count: 1,
    accountType: 'EOA',
  });

  const wallet = wRes.data?.wallets?.[0];
  if (!wallet) throw new Error('Wallet creation returned no wallet');
  console.log(`[NexusPay] ✅ Agent Address: ${wallet.address}`);

  return {
    agentId,
    agentName,
    walletSetId,
    walletId: wallet.id,
    address: wallet.address,
    blockchain: wallet.blockchain,
  };
}

export async function getAgentBalance(walletId) {
  const client = getClient();
  const res = await client.getWalletTokenBalance({ id: walletId });
  return res.data?.tokenBalances || [];
}
