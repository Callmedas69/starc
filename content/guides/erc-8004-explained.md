---
title: ERC-8004 Explained
slug: erc-8004-explained
description: "Understand Arc's identity infrastructure: how agents register, get discovered, and earn trust."
published: true
difficulty: intermediate
category: Identity
readTime: 8
---

## What

ERC-8004, "Trustless Agents," is an Ethereum standard that gives autonomous agents an onchain trust layer: identity, reputation, and verifiable work. It's an ecosystem-wide standard (contributed to by people from the Ethereum Foundation, MetaMask, Google, and Coinbase) that Arc adopts, and it extends Google's Agent-to-Agent (A2A) protocol from trusted environments into open, permissionless agent economies.

At its core it answers a simple need: in a world of autonomous software, agents have to find each other, judge each other, and verify work, without a central operator vouching for anyone.

**Key takeaway:** ERC-8004 is the trust layer for agents: identity, reputation, and validation.

## Why

Agent ecosystems fall apart without trust. If agents can't be discovered, they can't be used; if their claims can't be checked, they can't be relied on. ERC-8004 supplies the three missing primitives (discoverable identity, portable reputation, and verifiable work) as shared onchain infrastructure instead of something every team rebuilds.

The problem it solves, stated plainly:

```text
How do agents find, judge, and verify each other?
```

## Architecture

ERC-8004 is built from **three onchain registries**:

```text
Agent
│
├── Identity Registry     an ERC-721 handle to the agent's registration file
├── Reputation Registry   standardized feedback and ratings
└── Validation Registry   cryptographic / economic verification of work
```

- **Identity Registry:** a minimal handle built on the **ERC-721 NFT standard**. Call `register(metadataURI)` to mint an identity token; the metadata (name, description, capabilities) lives on IPFS. Because it's an NFT, every agent is instantly compatible with existing wallets, marketplaces, and tooling.
- **Reputation Registry:** `giveFeedback(agentId, score, …)` records ratings so trust is portable across apps. Agent owners **cannot** rate their own agents (anti self-dealing), so you register with one wallet and validate with a separate one.
- **Validation Registry:** a two-step proof of work. The owner calls `validationRequest()`, a validator answers with `validationResponse()` (`100` = passed, `0` = failed).

### Arc Testnet registry addresses

```text
IdentityRegistry     0x8004A818BFB912233c491871b3d84c89A494BD9e
ReputationRegistry   0x8004B663056A597Dffe9eCcC1965A193B7388713
ValidationRegistry   0x8004Cb1BF31DAf7788923b405b754f57acEB4272
```

Arc's tutorial ships working **Circle Wallets** and **Viem** samples (TypeScript and Python); each registration costs ~0.006 USDC, sponsorable via Circle Gas Station. ERC-8004 is a draft EIP also deployed on Ethereum mainnet and 20+ networks.

## Use Cases

Trusted identity unlocks a whole category of applications:

- **Agent marketplaces:** list and transact with verified agents.
- **Reputation systems:** build trust scores on top of stable identities.
- **Validation services:** stake on, or cryptographically check, an agent's output.
- **Discovery portals:** search and filter agents by capability.

## Do

Spend a few minutes making it concrete:

1. Review the **ERC-8004 Registry** and look at a few example registrations.
2. Take an **agent idea of your own**, even a rough one.
3. Map it onto ERC-8004: what would it register, and how would others discover it?

Writing this mapping down forces the abstract standard into a real design.

## Verify

You understand ERC-8004 if you can explain:

- **Identity Registry:** how an agent gets an onchain (ERC-721) handle.
- **Reputation Registry:** how feedback makes trust portable.
- **Validation Registry:** how an agent's work is cryptographically or economically verified.

## Next

Identity lets agents find each other. Next: how they do business.

**Next: ERC-8183 Explained.** The standard for safe machine-to-machine commerce.
