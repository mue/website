<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Mue 8

Until Mue 8 is out, anything in `content/` that it changes is written twice, with the markers in `scripts/mue-8-text.mjs`. The comparison is a table in `app/lib/compare.ts`, which uses `mue8(before, since)`. Do the same for new text, and follow "When Mue 8 is out" in `README.md` on the day. Facts about other extensions come from their own pages, never from memory: `bun run stores` prints most of them.

## Languages

Words on the main pages go in `messages/en-GB.json`, never in the page, and links come from `@/app/components/Link`. Add no translations: they come from Weblate. See "Languages" in `README.md`.
