---
title: x402 + Circle Wallet
slug: x402-circle-wallet
description: "How machines pay machines on Arc: the open x402 protocol settled in USDC through Circle agent wallets."
published: true
difficulty: intermediate
category: Payments
readTime: 9
---

## What

x402 is an open, internet-native payment protocol (pioneered by Coinbase) that revives the long-dormant **HTTP `402 Payment Required`** status code. It lets a service demand payment for a request and verify it automatically, in-band over HTTP, with no checkout page, no human, and no API keys.

It's chain-agnostic (networks are named in CAIP-2 format) and **not Arc-specific**. Arc's own agent standards are ERC-8004 (identity) and ERC-8183 (job settlement). You reach x402 **on** Arc through **Circle agent wallets**, which settle the payment in **USDC**. So the pairing is: x402 = the payment handshake, Circle Wallet = the USDC settlement rail.

**Key takeaway:** x402 turns HTTP 402 into a real payment handshake; on Arc, Circle wallets settle it in USDC.

## Why

The internet was never designed for machines to pay each other. As agents start consuming APIs, data, and compute autonomously, they need a way to settle value in real time.

x402 makes this practical for:

- **API monetization:** charge per request, automatically.
- **Autonomous payments:** agents pay without human approval.
- **Agent economies:** services that other agents can buy on demand.

The problem it solves:

```text
How do machines pay machines?
```

## Architecture

A paid request is a short HTTP handshake:

```text
1. Client  -> GET /api
2. Server  -> 402 Payment Required   (PAYMENT-REQUIRED header: amount, asset, network, recipient)
3. Client  -> retry GET /api          (with a signed payment authorization)
4. Facilitator confirms settlement onchain
5. Server  -> 200 OK + resource       (optional receipt header)
```

The server answers an unpaid request with a `402` and machine-readable payment requirements. The client pays and retries; a **facilitator** confirms the onchain settlement; the server then returns the resource. Payment and access are bound into one flow.

**Payment schemes** let the protocol fit different needs:

- **exact:** transfer a specific amount per request.
- **upto:** authorize up to a maximum, settle on actual usage (good for metered/streaming).
- **batch-settlement:** escrow plus off-chain vouchers, settled in batches.

## Circle Wallet

Circle Wallet is the money side of the equation:

- **Wallet:** holds funds for agents and services.
- **USDC:** a stable unit so prices don't swing.
- **Settlement:** moves value reliably when a payment clears.
- **Integration:** plugs into the x402 flow as the payment source via Circle's `pay-via-agent-wallet` skill (pay paid APIs in USDC) and the `use-circle-cli` tooling.

Stable settlement is what makes autonomous payments usable in practice, so agents can price services without worrying about volatility.

## Use Cases

Machine-native payments unlock:

- **Paid APIs:** metered access charged per call.
- **Agent subscriptions:** recurring autonomous payments.
- **Compute access:** pay-as-you-go processing.
- **Data access:** buy exactly the data you need.

## Do

Design a small system end to end:

```text
A paid AI API
```

Use **x402** for the payment flow and **Circle Wallet** for settlement. Trace a single request: how it's priced, how payment is attached, how it's verified, and how funds settle.

## Verify

You understand this guide if you can explain:

- **Payment flow:** how value attaches to a request.
- **Verification flow:** how the service confirms payment.
- **Settlement flow:** how funds clear via Circle Wallet.

## Next

You now understand the full Arc stack: identity, commerce, and payments. Choose where to go deep:

- **Identity Builder:** focus on ERC-8004.
- **Commerce Builder:** focus on ERC-8183.
- **Payment Builder:** focus on x402 + Circle Wallet.

Pick the track that matches what you want to build, then head to the **Tools** directory to gather what you need.
