---
title: Build With AI Tools
slug: build-with-ai-tools
description: "Wire your AI coding tool to Arc: the MCP docs server and Circle Skills, so your agent ships on Arc faster."
published: true
difficulty: intermediate
category: AI Tooling
readTime: 6
---

## What

Arc gives AI coding tools first-class access to the chain in two ways:

- The **Arc MCP server** lets your AI tool search and read live Arc docs during a conversation, so it answers from current docs instead of stale training data.
- **Circle Skills** are open-source skills that teach your AI tool how to configure Arc, deploy contracts, manage agent wallets, and pay APIs in USDC.

Wire both into your editor or agent and you spend less time copy-pasting docs and more time shipping.

**Key takeaway:** Connect your AI tool to Arc once, then let it do the lookups and the plumbing.

## Why

STARC's audience builds agents. These are the concrete rails, not theory. An agent that can read Arc's docs and call Circle's skills can go from "what is the chain ID" to "deployed and paying for an API in USDC" without you babysitting every step.

**Key takeaway:** The fastest Arc builder is the one whose tools already know Arc.

## Do

**1. Add the Arc MCP server** (no auth required).

Claude Code:

```bash
claude mcp add --transport http arc-docs https://docs.arc.io/mcp
```

Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "arc-docs": { "url": "https://docs.arc.io/mcp" }
  }
}
```

**2. Install Circle Skills.**

Claude Code:

```bash
/plugin marketplace add circlefin/skills
/plugin install circle-skills@circle
```

Vercel Skills CLI:

```bash
npx skills add circlefin/skills
```

Skills worth knowing:

- `use-arc`: chain config, RPC setup, contract deployment, USDC bridging.
- `pay-via-agent-wallet`: pay paid APIs in USDC via x402.
- `use-agent-wallet` and `fund-agent-wallet`: create and fund an agent wallet.

**3. Verify the connection.** Ask your AI tool a question like "What is Arc's chain ID and gas token?" It should answer from Arc docs (Chain ID 5042002, USDC). If it does not, recheck the MCP URL is exactly `https://docs.arc.io/mcp` and restart the tool.

## Verify

You are set up when:

- Your AI tool answers Arc questions from live docs, not guesses.
- Circle Skills are installed and `use-arc` shows up in your tool's skill list.

## Next

Your tools now know Arc. Point them at a real build.

**Next:** head back to your missions, or register your first agent with ERC-8004.
