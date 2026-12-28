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

## Words in Discover

The marketplace is also Discover in Mue, in a frame. Mue sends its translations there, so write words people see in the frame with `<Say id>` or `useWords()` from `app/lib/words`. The English is in `english.ts`, and again under `marketplace` in Mue's `en-GB.json`, which is what gets translated: change both. Outside Mue everything is in English.

## When Mue 8 is out

Pages in `content/` hold the text for before and after Mue 8 side by side, explained in `scripts/mue-8-text.mjs`. When it is in the Chrome, Edge and Firefox stores:

1. Set `MUE_8_IS_OUT` to `true` in `app/lib/constants/site.ts`.
2. Run `bun run stores`, then `bun run content`. It stops at each fact marked `TODO`, such as the month of the update, until you fill it in.
3. Fill in the facts it asks for in `app/lib/compare.ts`, check its other numbers against the stores and change `COMPARE_CHECKED`.
4. Read the tutorials in `content/blog` against the new version and replace the screenshots in `public/guides`. The about page also says which version its screenshots show.
5. Build, look at the pages, push, and run `bun run indexnow --all`.

Once it has settled, remove the old text and the markers.

## Help and contributing

Ask questions and share ideas on [Discord](https://discord.gg/zv8C9F8). Found a bug? [Open an issue](https://github.com/mue/website/issues). For a security problem, follow our [security policy](https://github.com/mue/.github/blob/main/SECURITY.md) instead.

Pull requests are welcome. Read the [contributing guidelines](https://github.com/mue/.github/blob/main/CONTRIBUTING.md) and our [Code of Conduct](https://github.com/mue/.github/blob/main/CODE_OF_CONDUCT.md) first.

## License

[BSD-3-Clause](LICENSE)
