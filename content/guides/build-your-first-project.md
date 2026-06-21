---
title: Build Your First Project
slug: build-your-first-project
description: Go from zero to a live deployment on Arc. The single most important milestone in your builder journey.
published: true
difficulty: beginner
category: Activation
readTime: 9
---

## What

In this guide you'll deploy a working project to the Arc testnet. You'll start from a ready-made starter, configure it, and push it live.

The deliverable is concrete:

```text
First Arc Deployment
```

By the end you'll have either a deployment URL or a contract address, proof that your code is running on Arc.

## Why

Deployment is the moment you stop reading about Arc and start building on it. It converts abstract knowledge into a real artifact you can point to, extend, and show others.

The first deployment is also the hardest, because it's the only one where every tool is new at once. Get past it and everything after is iteration.

**Key takeaway:** Shipping beats studying. The first deployment is the most important milestone.

## Setup

Arc's official tutorial uses **Foundry** (`forge`, `cast`) and its default `Counter` contract. `forge init` scaffolds a working contract, tests, and deploy script, so you ship without writing any new Solidity. Make sure you have:

```text
[x] Shell      macOS, Linux, or Windows + WSL
[x] Foundry    forge / cast / anvil installed
[x] Wallet     funded with testnet USDC (Arc's native gas token)
```

If any box is unchecked, handle it first. An empty USDC balance is the most common reason a first deploy stalls.

## Do

Work through these in order:

**1. Install Foundry and scaffold a project**

```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
forge init hello-arc && cd hello-arc
```

This generates `src/Counter.sol`, `test/Counter.t.sol`, and `script/Counter.s.sol`.

**2. Point Foundry at Arc Testnet.** Create a `.env` (never commit it):

```bash
ARC_TESTNET_RPC_URL="https://rpc.testnet.arc.network"
source .env
```

**3. Compile and test locally**

```bash
forge test
```

**4. Create and fund a wallet.** Generate a keypair, then fund it with USDC:

```bash
cast wallet new
```

Add the printed private key to `.env` as `PRIVATE_KEY="0x..."` and `source .env`. Then visit the **Circle Faucet** (`https://faucet.circle.com`), select **Arc Testnet**, paste your address, and request testnet USDC. Arc pays gas in USDC, so this funds the deploy.

**5. Deploy to Arc Testnet**

```bash
forge create src/Counter.sol:Counter \
  --rpc-url $ARC_TESTNET_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast
```

The output prints `Deployed to: 0x...` and a transaction hash.

**6. Verify and interact.** Confirm onchain, then call the contract:

```bash
cast call <COUNTER_ADDRESS> "number()(uint256)" --rpc-url $ARC_TESTNET_RPC_URL   # returns 0
cast send <COUNTER_ADDRESS> "increment()" --rpc-url $ARC_TESTNET_RPC_URL --private-key $PRIVATE_KEY
```

Re-run the `cast call`. It now returns `1`.

> **Prefer Hardhat?** Arc is fully EVM-compatible. Add an `arcTestnet` network in `hardhat.config.js` with `url: "https://rpc.testnet.arc.network"` and `chainId: 5042002`, then `npx hardhat run scripts/deploy.js --network arcTestnet`.

Move one step at a time. If a step fails, fix that step before moving on, and don't stack changes.

> **Before you ship real contracts, review Arc's [EVM differences](https://docs.arc.io/arc/references/evm-differences).** The Counter above is safe, but Arc diverges from standard EVM in ways that bite real apps:
> - `PREVRANDAO` always returns `0`, so there's no onchain randomness; use a VRF.
> - Native-USDC value transfers can **revert even with a sufficient balance** (zero-address, blocklisted address, or any burn).
> - Foundry's `anvil` runs a standard EVM and **cannot** reproduce Arc behavior, so test against an Arc RPC, not a local fork.

## Verify

You've shipped when you have a **contract address** and **transaction hash** from the deploy step. Paste the transaction hash into the **Arc Explorer** (`https://testnet.arcscan.app`) and confirm it resolves. If it shows up onchain (with sub-second finality, it's near-instant), you're done. You're now a builder who has deployed on Arc.

## Common Errors

A few failures show up again and again:

- **Insufficient balance:** your wallet has no testnet USDC. Revisit the Circle Faucet (`faucet.circle.com`) and confirm the funds arrived in the explorer.
- **Invalid RPC:** wrong or unreachable endpoint. Confirm `ARC_TESTNET_RPC_URL` is `https://rpc.testnet.arc.network` and that you ran `source .env`.
- **Wrong chain ID:** your config targets the wrong network. Arc Testnet is chain ID `5042002`.

Most first-deploy errors fall into one of these three. Check them before assuming anything deeper is wrong.

## Next

You've shipped. Now learn what makes Arc worth building on.

**Next: ERC-8004 Explained.** How identity works on Arc, and why it's the foundation of agent apps.
