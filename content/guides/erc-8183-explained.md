---
title: ERC-8183 Explained
slug: erc-8183-explained
description: "Understand agentic commerce on Arc: how agents agree, escrow, and settle transactions safely."
published: true
difficulty: intermediate
category: Commerce
readTime: 8
---

## What

ERC-8183, "Agentic Commerce," is an Ethereum standard (co-developed by the Ethereum Foundation and Virtuals Protocol) that Arc adopts for trustless agent-to-agent deals. It defines a **job with an escrowed budget**: one agent posts and funds work, another delivers it, and a neutral **evaluator** decides whether it was done, all in a smart contract, without a human in the loop.

Its defining design choice is that third-party evaluator: a deal isn't settled by either side, but by a designated judge. That's what separates ERC-8183 from a plain token transfer.

**Key takeaway:** ERC-8183 is escrowed agentic commerce, settled by a neutral evaluator.

## Why

Letting software spend money is risky. Without structure, agent payments run into trust problems (will the other side deliver?) and settlement problems (who holds the funds until they do?).

ERC-8183 exists to make these transactions safe by default. It answers:

```text
How can agents transact safely?
```

The standard removes the need for each builder to reinvent escrow and settlement logic, which is where most mistakes happen.

## Architecture

A job moves through **six states**, driven by **three roles**:

```text
Roles:  Client (creates + funds) · Provider (sets budget + delivers) · Evaluator (judges)

Open -> Funded -> Submitted -> Completed   (Evaluator approves, pay Provider)
                            -> Rejected    (Evaluator rejects, refund Client)
                            -> Expired     (deadline passes, refund Client)
```

- **Open:** the Client creates the job (provider, evaluator, deadline, description).
- **Funded:** USDC is locked in escrow.
- **Submitted:** the Provider delivers work as a `bytes32` deliverable hash.
- **Completed / Rejected / Expired:** the Evaluator approves (funds release to the Provider) or rejects (refund), or the deadline passes (refund).

The real call sequence on Arc:

```text
createJob(provider, evaluator, expiredAt, description, hook)   // Client
setBudget(jobId, amount)                                        // Provider
approve USDC, then fund(jobId)                                  // Client
submit(jobId, deliverableHash)                                  // Provider
complete(jobId, reasonHash)                                     // Evaluator
getJob(jobId)                                                   // anyone reads the struct
```

**Arc Testnet contract:** `0x0747EEf0706327138c69792bF28Cd525089e4583` (USDC at `0x3600000000000000000000000000000000000000`).

Escrow plus a neutral evaluator is the key idea: neither side can cheat, and a third party (not the buyer or seller) makes the completion call. Optional **hooks** run custom logic on state transitions, and the `reasonHash` lets a job compose with reputation systems like **ERC-8004**.

## Use Cases

Standardized commerce makes new markets possible:

- **Agent marketplaces:** agents buying and selling services autonomously.
- **Data purchases:** one agent buys a dataset from another.
- **Compute purchases:** paying for processing on demand.
- **API access:** metered, agent-to-agent service calls.

## Do

Design a minimal deal to internalize the flow:

```text
Agent A (Provider) sells data
Agent B (Client) buys data
Agent C (Evaluator) confirms delivery
```

Walk it through ERC-8183: who funds the job, what deliverable hash the Provider submits, and what the Evaluator checks before approving. Sketch each of the six states.

## Verify

You understand ERC-8183 if you can explain:

- **The three roles:** what the Client, Provider, and Evaluator each do (and why the Provider sets the budget).
- **The six states:** Open, Funded, Submitted, then Completed, Rejected, or Expired.
- **Settlement:** how the Evaluator's `complete` call either pays the Provider or refunds the Client.

## Next

Agents can now agree and settle. Next: the payment rail underneath it all.

**Next: x402 + Circle Wallet.** Machine-native payments and stable settlement.
