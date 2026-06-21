# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js 16 — verify APIs against bundled docs

This repo runs **Next.js 16.2.9 + React 19.2.4**. Many App Router APIs changed from older Next.js. Before writing Next-specific code (route handlers, `params`/`searchParams`, `cookies()`/`headers()`, caching, config), read the relevant guide under `node_modules/next/dist/docs/` — do not rely on training-data conventions. Docs map:

- `01-getting-started/` — project setup, layouts, fonts
- `02-guides/` — caching, data fetching, migration
- `03-api-reference/` — `app/` file conventions, functions, `next.config` options
- `04-glossary.md`

`params` and `searchParams` (page/layout props) and `cookies()`/`headers()` are async — `await` them.

## Commands

```bash
npm run dev      # dev server, http://localhost:3000
npm run build    # production build (also the type/build check — run before claiming done)
npm run start    # serve the production build
npm run lint     # eslint (flat config)
```

No test runner is configured. There is no `tsc` script; type errors surface through `npm run build`.

## Architecture

App Router only (`app/`). Currently a near-default `create-next-app` scaffold:

- `app/layout.tsx` — root layout; loads Geist / Geist Mono via `next/font/google`, exposing them as the `--font-geist-sans` / `--font-geist-mono` CSS variables.
- `app/globals.css` — Tailwind v4 entry. **No `tailwind.config.js`** — theme is configured in CSS via `@import "tailwindcss";` and the `@theme inline { … }` block. Color tokens (`--background`, `--foreground`) are CSS vars switched by `prefers-color-scheme`.
- `app/page.tsx` — home route.

Conventions:

- Path alias `@/*` → repo root (e.g. `@/app/...`), set in `tsconfig.json`.
- TypeScript `strict` mode is on.
- PostCSS uses `@tailwindcss/postcss` (Tailwind v4) — there is no `autoprefixer`/legacy Tailwind plugin.
