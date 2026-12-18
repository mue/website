# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, weighted equally. Each section of the site serves its own audience, and none outranks the others:

- **Prospective users** deciding whether to install Mue: home, download and demo, then the browser's extension store.
- **Existing users** extending Mue with marketplace addons (photo packs, quote packs, preset settings), on the site and inside the extension, where the marketplace is embedded. They also reach the blog, changelog and uninstall pages from the extension.
- **Contributors and developers** using the docs and API reference, the in-browser addon creator, and translations.

## Product Purpose

muetab.com is the home of Mue, a free, open-source new tab extension for Chrome, Edge, Firefox and Whale. The site gets people to install Mue, hosts the addon marketplace, documents the extension, its API and its marketplace format, and publishes news and changelogs. Success means installs from the site, marketplace installs from both the site and the embed, and contributors finding what they need in the docs.

## Positioning

Mue is free, open-source and does no tracking: all data stays on the device. It has been maintained since 2018 and is built in the open by a community. It has its own in-house photography library, a community marketplace, and customisable widgets.

## Operating Context

- The marketplace is embedded in the extension via `?embed=true` and talks to the extension over `postMessage`. Embedded pages hide the site chrome and must blend into the extension in light and dark themes.
- Live data comes from api.muetab.com (images, photographers, marketplace).

## Capabilities and Constraints

- Stack: TanStack Start, React 19, Tailwind CSS v4 and shadcn/Radix UI, deployed to Cloudflare Workers.
- Every current route and its copy is kept: home, download, demo, marketplace (browse, item, author, collections, create), docs, blog and changelog, showcase, photography, branding, contact, privacy, license, DMCA, uninstall.
- Light and dark themes, with a toggle, are required.

## Brand Commitments

- Name: Mue. Taglines "Modifiable. User-centric. Experience." and "Stop staring at blank tabs." are fixed.
- Mue orange `#FF5C25` and the brand gradient `#ffb032 → #dd3b67` are fixed.
- The Mue logo (`src/components/logo.tsx`, `public/mue-logo.png`) is fixed.
- Typefaces are not binding: Alfa Slab One, Lexend Deca and Inter may be replaced.

## Evidence on Hand

- Stats: maintained since 2018, 5,000+ monthly active users, 10,000,000+ tabs opened, 700+ GitHub stars, 70+ forks, 50+ collaborators. "10,000+ monthly active users" on the current homepage is wrong and must not be used.
- Product screenshots: `public/muetab_screenshot.webp`, `public/muetab_screenshot_2.webp`. Feature images in `public/home/`. Community setup screenshots in `public/showcase/`. Blog post images in `public/blog/`.
- No testimonials, press quotes or reviews are on hand. Do not invent any.

## Product Principles

1. Show the product. A new tab extension is judged by how it looks, so the site leads with real Mue.
2. Every audience gets a surface built for its job: persuade on the landing pages, operate in the marketplace, read in the docs and blog.
3. Privacy and openness are facts to state plainly, not slogans.
4. The embedded marketplace must feel at home inside the extension.
