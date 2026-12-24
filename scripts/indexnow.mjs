// Tells Bing and the other search engines that use IndexNow which pages changed.
// It only sends public addresses. Run it after a deploy:
//   bun run indexnow /about /guides/new-tab-ideas
//   bun run indexnow --all
import { SITE_URL } from '../app/lib/constants/site.ts';

const KEY = '9047b87508c6c639c9dda6cf96257747';
const args = process.argv.slice(2);

async function fromSitemap() {
  const xml = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

const urlList = args.includes('--all')
  ? await fromSitemap()
  : args.map((path) => new URL(path, SITE_URL).href);

if (urlList.length === 0) {
  console.error('Name the pages that changed, or use --all.');
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: ${response.status} for ${urlList.length} pages`);
if (!response.ok) process.exit(1);
