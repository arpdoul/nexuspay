// index.mjs — NexusPay Entry Point

import { runNexusPayDemo } from './src/agentOrchestrator.mjs';

console.log('[NexusPay] Starting...\n');

runNexusPayDemo()
  .then(result => {
    console.log('[NexusPay] Final result saved:');
    console.log(JSON.stringify(result, null, 2));
  })
  .catch(err => {
    console.error('[NexusPay] Fatal error:', err.message);
    process.exit(1);
  });
