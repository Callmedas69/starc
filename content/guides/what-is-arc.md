---
title: What Is Arc?
slug: what-is-arc
description: "Get oriented in the Arc ecosystem: what it is, why it exists, and the core components you'll build on."
published: true
difficulty: beginner
category: Orientation
readTime: 6
---

## What

Arc is a **stablecoin-native Layer-1 blockchain** built for the agent economy. Its defining choice: **USDC is the native gas token**. You pay transaction fees in a stable dollar asset instead of a separate volatile cryptocurrency. EURC and USYC are natively supported too.

Arc isn't only for agents. It powers payments, lending, FX, and treasury too. This guide focuses on the **agent economy** layer, where individual builders have the most early leverage.

One gotcha worth knowing early: USDC has **two interfaces over one balance**. The native gas representation uses **18 decimals**, while the ERC-20 interface (at `0x3600000000000000000000000000000000000000`) uses **6 decimals**. Same money, two decimal views, so always read `decimals()` rather than assuming.

It's **fully EVM-compatible** (Reth execution at the Osaka hard-fork level), so the Solidity, Hardhat, Foundry, and Viem you already know carry over with minimal changes. Consensus is Malachite BFT, which gives **deterministic sub-second finality** (~0.48s block time, no chain-reorg risk). Post-quantum wallet signatures (`SLH-DSA-SHA2-128s`) are on Arc's roadmap: opt-in beta at mainnet launch, not yet live on testnet. Arc is currently in **testnet**, so you can build and deploy today without spending real money.

On top of the chain sits a small set of standards, the pieces autonomous software needs to act on its own:

```text
Arc
│
├── Identity   (ERC-8004)
├── Commerce   (ERC-8183)
├── Payments   (x402)
└── Wallet     (Circle)
```

### Arc Testnet at a glance

| Property | Value |
|----------|-------|
| Network | Arc Testnet |
| Chain ID | `5042002` |
| Gas token | USDC (18 decimals) |
| RPC endpoint | `https://rpc.testnet.arc.network` |
| Block explorer | `https://testnet.arcscan.app` |
| Faucet | `https://faucet.circle.com` |
| Finality | Deterministic, sub-second |

**Key takeaway:** Arc is a stablecoin-native, EVM-compatible L1, and USDC is the gas.

## Why

Arc exists because agents and autonomous software need infrastructure that humans take for granted: a way to prove who they are, to agree on a deal, and to pay each other. General-purpose chains don't make these primitives first-class. Arc does.

For you, the timing matters. Small, early ecosystems are where individual builders have the most leverage: less competition, more visibility, and a real chance to define the patterns everyone else copies later.

**Key takeaway:** Small ecosystems create opportunities for builders.

## Do

Spend ten minutes getting a feel for the ecosystem. Open each of these and look around:

1. **Arc Docs** ([docs.arc.io](https://docs.arc.io)): skim the overview to see how the chain is described.
2. **Arc Explorer** ([testnet.arcscan.app](https://testnet.arcscan.app)): watch real transactions flow through the testnet.
3. **Circle Faucet** ([faucet.circle.com](https://faucet.circle.com)): see how testnet USDC is requested (you'll use this soon).

Then write down **one thing you found interesting**. That single note is your first anchor into the ecosystem.

## Verify

You've understood this guide if you can answer, in your own words:

- What is Arc?
- What is ERC-8004 (Identity)?
- What is ERC-8183 (Commerce)?
- What is x402 (Payments)?

If any answer is fuzzy, re-skim the matching section above. You don't need depth yet, just the shape of the map.

## Next

You have the map. Now get the keys.

**Next: Build Your First Project.** The fastest path from understanding Arc to shipping on it.
