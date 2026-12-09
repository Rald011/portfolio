# Project facts

- Stack: Next.js 16.5.0 App Router, React 19.2.9, TypeScript 5.9.3, ESLint 9.39.5. Styling is hand-written CSS; no Tailwind.
- Layout: `src/app` routes, layout and metadata; `src/components` UI; `src/data` profile, projects and skills content; `src/lib/github.ts` GitHub activity fetching with revalidate every 3600s.
- Env: `GITHUB_TOKEN` is read from `process.env`; Next loads `.env.local` at the repo root (not present in this checkout). Set it in Vercel for production. `.env.example` is the template. Never open or edit `.env` files.
- Commands: lint with `npm run lint`; types with `npx tsc --noEmit`; unit test with `npm test` (runs only `src/components/screenshotCarousel.test.ts`, works on Termux). Do not run build on Termux.
- Visual tests (Playwright + Argos) run in CI only and cannot be verified on device.
- Deploy: Vercel auto-deploys `main`; other branches get previews. CI job `check` runs `npm ci`, `npm run lint`, `npx tsc --noEmit`.
- Branches: create a `test` branch only to preview on Vercel, then delete it after the preview is no longer needed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
