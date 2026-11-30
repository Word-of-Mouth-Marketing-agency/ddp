# DDP Egypt website

Static Next.js foundation for the DDP Egypt corporate website. The current pages are setup placeholders; homepage design notes are needed before visual sections are added.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 11.1.1

## Commands

```sh
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

The production build writes a static site to `out/`. Upload the **contents** of `out/` to the cPanel document root. Routes are exported as directories with `index.html`, including `/en/` and `/ar/`; no Node.js server or deployment workflow is required.

Because the site is statically exported, runtime middleware, server locale negotiation, server actions, and API routes are not available. Use explicit locale-prefixed paths and generate every dynamic route at build time.
