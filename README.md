# DDP Egypt website

Static Next.js homepage for DDP Egypt. English is available at `/` and `/en/`, and Arabic at `/ar/`. The quote form opens a draft in the visitor’s email app.

Photography, map data, and brand asset credits are in [ASSET-SOURCES.md](./ASSET-SOURCES.md).

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 12.24.0

## Commands

```sh
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
```

The production build writes a static site to `out/`. Upload the **contents** of `out/` to the cPanel document root. Routes are exported as directories with `index.html`, including `/en/` and `/ar/`; no Node.js server or deployment workflow is required.

Because the site is statically exported, runtime middleware, server locale negotiation, server actions, and API routes are not available. Use explicit locale-prefixed paths and generate every dynamic route at build time.
