# NexusPay — Autonomous Agent Payment Infrastructure

> An SDK enabling AI agents to autonomously hold USDC wallets, hire subagents, and settle payments onchain — built on Circle Developer Wallets and Arc Testnet.

## Live Demo (ARC-TESTNET)

| Agent | Address |
|-------|---------|
| Orchestrator | `0x72478d18b613f5240ee0454af1ac8ae3c94ad7a6` |
| DataCollector | `0xbbdbfc139dc66a93142735ff675e7504ae7bd199` |
| Summarizer | `0xe45f7b842230ff0ae1cde0ac14b179d65b16eaed` |

**Proof TX:** `1fe59c97-4d19-5ed9-afa2-af2c54466541` — 0.25 USDC settled on Arc Testnet

## What It Does

NexusPay gives AI agents economic identity:

1. Each agent gets its own Circle USDC wallet
2. Orchestrator agent assigns tasks to subagents
3. Subagents complete tasks and receive USDC payment
4. All settlement happens onchain via Circle + Arc

## Circle Products Used

| Product | Usage |
|---------|-------|
| Developer Wallets | One wallet per agent identity |
| ARC-TESTNET | Settlement layer for agent payments |
| Paymaster | (roadmap) Gas paid in USDC |
| Nanopayments | (roadmap) Sub-cent micropayments |
| CCTP | (roadmap) Cross-chain agent coordination |

## Quickstart

```bash
git clone https://github.com/arpdoul/nexuspay
cd nexuspay
npm install
cp .env.example .env
# Add your CIRCLE_API_KEY and CIRCLE_ENTITY_SECRET
node index.mjs
