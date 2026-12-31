![Mue banner](.github/banner.webp)

<h1 align="center">Mue Website</h1>

<p align="center">Mue’s landing pages, documentation, blog and marketplace</p>

<p align="center">
  <a href="https://muetab.com">Website</a> ·
  <a href="https://muetab.com/docs">Documentation</a> ·
  <a href="https://muetab.com/blog">Blog</a> ·
  <a href="https://discord.gg/zv8C9F8">Discord</a>
</p>

## What’s here

- **Landing pages**: what Mue is and where to get it
- **Documentation**: guides, API reference and the design system
- **Marketplace**: browse widgets, setups, photo packs and quote packs, with an item creator
- **Blog**: news and updates

## Development

Requirements: [Bun](https://bun.sh)

```bash
bun install
bun run dev                # http://localhost:3000
bun run build
bun run lint
bun run format             # (use format:check to only check)
bun run stores             # what the browser stores say about Mue and the extensions we compare it with
bun run indexnow <paths>   # updates Bing which pages changed, once they are live (--all for every page)
```

## Markdown for AI assistants

`scripts/markdown-pages.mjs` writes every page in `content/` and the packages' docs as Markdown too, at the page's address with `.md` after it. `/llms.txt` lists them and `/llms-full.txt` has the docs and the comparison in one file. The marketplace changes without a build, so `app/lib/marketplace-markdown.ts` writes its pages when they are asked for, and `/marketplace.md` lists everything in it. `worker.ts` sends the Markdown to anyone who asks for a page with `Accept: text/markdown`, which `bun run preview` shows but `bun run dev` doesn't.

## Languages

The main pages are translated. Docs, the blog and the legal pages are only in English, and so are the Markdown pages, link card pictures and structured data about Mue.

Words go in `messages/en-GB.json`, in the same shape as Mue's locale files: nested keys, `{name}` placeholders, and `_one` / `_other` keys for plurals. Use `getI18n()` from `app/lib/i18n/server` in server components, `useI18n()` from `app/lib/i18n/client` in client ones, and `<T id>` for a sentence with a link in it. Unknown keys fail the typecheck. Import links from `@/app/components/Link`, which keeps the language someone is reading in.

Translations come from Weblate, which writes `messages/<locale>.json` with the same codes as Mue. A language exists once it has a file: it gets its own addresses (`/de-DE/about`), a place in the footer's language picker, `hreflang` links and sitemap entries after the next build. English keeps the addresses without a prefix, and anything a translation is missing is in English. Right-to-left languages are listed in `app/lib/i18n/locales.ts`.

The Weblate component still needs creating: file mask `messages/*.json`, template `messages/en-GB.json`.

US English (`messages/en-US.json`) holds only what is spelt differently. Add to it when new English needs it.

The pages are under `app/[locale]`, and `next.config.ts` rewrites addresses without a prefix to English, so there is no middleware.

## Words in Discover

The marketplace is also Discover in Mue, in a frame, so its words are only translated in Mue. Mue sends them to the frame, and `scripts/sync-mue-words.mjs` copies them into `messages-from-mue/` for people reading muetab.com. A GitHub workflow runs it every day and commits what changed. Don't add `messages-from-mue/` to Weblate, and don't edit the translations there.

Write words people see in the frame with `<Say id>` or `useWords()` from `app/lib/words`. The English is under `marketplace` in `messages-from-mue/en-GB.json`, and again under `marketplace` in Mue's `en-GB.json`: change both, or the new words are never translated.

A language isn't offered until something in `messages/` is translated, so the marketplace words alone don't add one.

## Help and contributing

Ask questions and share ideas on [Discord](https://discord.gg/zv8C9F8). Found a bug? [Open an issue](https://github.com/mue/website/issues). For a security problem, follow our [security policy](https://github.com/mue/.github/blob/main/SECURITY.md) instead.

Pull requests are welcome. Read the [contributing guidelines](https://github.com/mue/.github/blob/main/CONTRIBUTING.md) and our [Code of Conduct](https://github.com/mue/.github/blob/main/CODE_OF_CONDUCT.md) first.

## License

[BSD-3-Clause](LICENSE)
