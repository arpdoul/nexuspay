import fs from 'fs';

const FILE = './nexuspay-wallets.json';

export function saveWallets(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  console.log(`[NexusPay] Wallets saved to ${FILE}`);
}

export function loadWallets() {
  if (fs.existsSync(FILE)) {
    return JSON.parse(fs.readFileSync(FILE, 'utf-8'));
  }
  return null;
}
