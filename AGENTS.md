# AGENTS.md

## Commands

```
pnpm dev       # dev server (port 3000)
pnpm build     # production build
pnpm start     # serve production build
pnpm lint      # ESLint (flat config)
```

Always use `pnpm`, not `npm` or `yarn`.

## Stack

- **Next.js 16** (App Router) — breaking changes from earlier versions. Read `node_modules/next/dist/docs/` or the online docs before writing code. Heed deprecation warnings.
- **React 19**
- **Tailwind CSS v4** — uses `@import "tailwindcss"` in `globals.css`, NOT the old `@tailwind` directives. PostCSS plugin is `@tailwindcss/postcss`.
- **TypeScript strict** — path alias `@/*` maps to project root.

## Structure

- `app/` — App Router entrypoint. `layout.tsx` wraps all pages. `page.tsx` is the home route.
- `public/` — static assets served at root.
- No test framework is configured. No CI is configured.

## Gotchas

- Tailwind v4 theming uses `@theme inline` blocks in `globals.css`, not `tailwind.config.js`.
- ESLint uses flat config (`eslint.config.mjs`), not `.eslintrc`.
- `next.config.ts` is TypeScript, not JS.
- No `tailwind.config.*` file exists — Tailwind v4 auto-detects content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
