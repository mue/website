import 'server-only';

// plain fetch only: Workers can't run the raw-socket HTTP clients store-scraping libraries use

async function fetchFirefoxVersion(): Promise<string | null> {
  try {
    const res = await fetch('https://addons.mozilla.org/api/v5/addons/addon/mue/');
    if (!res.ok) return null;
    const data = await res.json();
    return data.current_version?.version ?? null;
  } catch {
    return null;
  }
}

async function fetchChromeVersion(): Promise<string | null> {
  try {
    const res = await fetch(
      'https://chromewebstore.google.com/detail/bngmbednanpcfochchhgbkookpiaiaid?hl=en',
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
    );
    if (!res.ok) return null;
    const html = await res.text();
    // the page's embedded item data holds `"<version>",[<updated timestamp>],"<size>"`
    const match = /"(\d+(?:\.\d+)+)",\[\d+,\d+\],"[\d.]+\s?[KMG]i?B"/.exec(html);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

async function fetchEdgeVersion(): Promise<string | null> {
  try {
    const res = await fetch(
      'https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/aepnglgjfokepefimhbnibfjekidhmja',
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0',
        },
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.version ?? null;
  } catch {
    return null;
  }
}

export async function getBrowserVersions() {
  const [chrome, edge, firefox] = await Promise.all([
    fetchChromeVersion(),
    fetchEdgeVersion(),
    fetchFirefoxVersion(),
  ]);
  return { chrome, edge, firefox, whale: chrome };
}
