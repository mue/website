// Prints what the browser stores say about Mue and the extensions in content/compare and
// content/alternatives, to check the numbers on those pages.
//   bun run stores
const CHROME = {
  Mue: 'bngmbednanpcfochchhgbkookpiaiaid',
  Momentum: 'laookkfknpbbblfpciffpaejjkokdgca',
  Bonjourr: 'dlnejlppicbjfcfcedcflplfjajinajd',
  Tabliss: 'hipekcciheckooncpjeljhnekcoolahp',
  TablissNG: 'dlaogejjiafeobgofajdlkkhjlignalk',
  'Renewed Tab': 'laljofodhebajcajogbolahbjdcnfgkf',
  Anori: 'ddeaekifelikgnaacipabpmjpffgifek',
  nightTab: 'hdpcadigjkbcpnlcpbcohpafiaefanki',
};

const MUE_ON_EDGE =
  'https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/aepnglgjfokepefimhbnibfjekidhmja';
const MUE_ON_FIREFOX = 'https://addons.mozilla.org/api/v5/addons/addon/mue/';

const FACTS = {
  version: /Version ([\d.]+)/,
  updated: /Updated (\w+ \d+, \d{4})/,
  users: /([\d.,]+[KM]?\+?) users/,
  rating: /([\d.]+) out of 5/,
  ratings: /([\d.,]+[KM]?) ratings/,
  languages: /Languages (\d+ languages|\w+)/,
};

async function get(url) {
  const response = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);

  return response;
}

async function fromChrome(id) {
  const html = await (await get(`https://chromewebstore.google.com/detail/${id}?hl=en`)).text();
  const text = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  return Object.fromEntries(
    Object.entries(FACTS).map(([name, pattern]) => [name, text.match(pattern)?.[1] ?? '?']),
  );
}

const chrome = await Promise.all(
  Object.entries(CHROME).map(async ([name, id]) => {
    return [name, await fromChrome(id).catch(({ message }) => ({ version: message }))];
  }),
);

const edge = await (await get(MUE_ON_EDGE)).json();
const firefox = await (await get(MUE_ON_FIREFOX)).json();

console.log('Chrome Web Store');
console.table(Object.fromEntries(chrome));

console.log('Mue in the other stores');
console.table({
  Edge: {
    version: edge.version,
    updated: new Date(edge.lastUpdateDate * 1000).toISOString().slice(0, 10),
  },
  Firefox: {
    version: firefox.current_version.version,
    updated: firefox.last_updated.slice(0, 10),
  },
});
