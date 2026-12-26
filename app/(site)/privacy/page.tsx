import type { Metadata } from 'next';

import {
  LegalCard,
  LegalContact,
  LegalList,
  LegalPage,
  LegalSection,
} from '@/app/(site)/_components/legal/LegalPage';

import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Policy | Mue',
  description:
    'What Mue keeps in your browser, every service it contacts and what each one is sent. The extension has no analytics and no accounts.',
};

const summary = [
  ['Kept on your device', 'Your settings, notes, tasks and uploaded photos stay in your browser.'],
  ['No accounts or analytics', 'The extension has neither, and we can’t see how you use it.'],
  ['Yours to switch off', 'Turn off a feature, or use offline mode, and its requests stop.'],
] as const;

type Feature = readonly [name: string, body: string];

/** What versions 7.1 to 7.6 contact. Version 8 contacts these too, apart from `addedIn8`. */
const features: Feature[] = [
  [
    'Photos',
    'Mue asks our API (api.muetab.com) for a photo and sends the categories and size you picked and the photos you hid. Photos from packs load straight from the sites that host them, such as Unsplash.',
  ],
  [
    'Photo map',
    'When a photo has a place, our API gets a small map of it from Mapbox. Mapbox sees where the photo was taken and our server, but not you. You can turn the map off under Background.',
  ],
  [
    'Quotes',
    'Mue asks our API for a random quote. On some older versions the request also has your quote language. If the author’s picture is on, it comes from Wikipedia, which sees the author’s name.',
  ],
  [
    'Weather',
    'Off until you turn it on. Mue sends the place you typed to our API, which asks OpenWeather for the forecast. If you choose Auto, your browser asks for permission first, and your position is sent to our API once to find the name of the place.',
  ],
  [
    'Quick links',
    'If a link has no icon of its own, Mue gets one from Icon Horse, which sees the address of the link. When you add a link without a name, Mue opens the address to read its title.',
  ],
  [
    'Search',
    'What you search for goes to your search engine when you press Enter. In version 7.1, still the one for Edge, autocomplete also sends what you type to our API if you turn it on. If you use voice search, your browser turns your speech into text, and may send it to its maker to do that.',
  ],
  [
    'Fonts',
    'If you import a font from Google Fonts, it loads from there, and Google sees the name of the font.',
  ],
  [
    'Marketplace',
    'Discover shows pages from this website, so what we say about the website below counts there too. Adding something asks our API for it. We count how often each item is viewed and added, not by whom.',
  ],
  [
    'About and news',
    'The settings ask our server for news about Mue and the list of its sponsors, and GitHub for the list of people who work on it.',
  ],
  [
    'Error reports',
    'If Mue crashes, you can press a button to report it. Only then is the error sent to Sentry, a service we use to find problems. Nothing is sent by itself.',
  ],
];

const addedIn8: Feature[] = [
  [
    'Sync',
    'Off until you turn it on. Your browser then keeps a copy of your settings, notes, tasks and links, and copies it to other computers where you are signed in to it. The maker of your browser runs this, and we can’t see any of it.',
  ],
  [
    'Pictures on Imgur',
    'Pictures from the marketplace and photo packs that are on Imgur load through DuckDuckGo, because Imgur blocks some countries. DuckDuckGo sees that request instead of Imgur.',
  ],
  [
    'Photo map',
    'Maps come from OpenFreeMap or CARTO, and OpenStreetMap is asked which country the photo is in. Your browser contacts them directly, so they see your IP address and where the photo was taken.',
  ],
  [
    'Embeds',
    'When you add an address to an embed or choose to check it again, it is sent to muetab.com, which asks the site whether it allows embedding. We do not store or log the address, and addresses on your own network are not sent.',
  ],
  [
    'News',
    'The addresses of the feeds you pick are sent to muetab.com, which reads the feeds and sends back the headlines. We do not store or log which feeds you read. If you turn on pictures, they load straight from the news sites.',
  ],
  [
    'Custom widgets',
    'Custom widgets from the marketplace contact the sites they name, straight from your browser. Mue lists those sites before you add one. They see what any site you visit does, such as your IP address, and the options you pick. We are not involved and see none of it.',
  ],
  [
    'Share links',
    'A share link holds the whole setup after the # in the link, a part that browsers never send. We do not receive, store or count what is in it, and it is read only in the browser of the person who opens it.',
  ],
];

const website: Feature[] = [
  [
    'Visits',
    'We use Cloudflare Web Analytics to count visits to muetab.com. It uses no cookies. It is not used on the page that opens share links.',
  ],
  [
    'Logs',
    'Cloudflare keeps a log of requests to this website for up to a week, so we can find problems.',
  ],
  [
    'Pictures',
    'Pictures in the marketplace load from the sites that host them, such as Unsplash. Those on Imgur load through DuckDuckGo, because Imgur blocks some countries, so DuckDuckGo sees that request instead of Imgur.',
  ],
  [
    'Status',
    'The line at the bottom of each page that says whether everything is working comes from GitHub.',
  ],
  [
    'Survey',
    'The page you see after removing Mue has an optional survey, made with Tally. We get the answers you send.',
  ],
];

function FeatureList({ items }: { items: Feature[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
      {items.map(([name, body]) => (
        <div key={name} className="contents">
          <dt className="font-semibold text-foreground">{name}</dt>
          <dd className="-mt-5 sm:mt-0">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function PrivacyPage() {
  return (
    <LegalPage
      current="/privacy"
      title="Privacy policy"
      intro="Mue has no accounts, no advertising and no analytics in the extension. Your settings stay in your browser. Some features need to ask a service for something, and this page lists every one."
      meta="Last updated: 26 December 2026"
    >
      <ul className="grid gap-4 sm:grid-cols-3">
        {summary.map(([title, body]) => (
          <li key={title}>
            <LegalCard className="h-full">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">{body}</p>
            </LegalCard>
          </li>
        ))}
      </ul>

      <LegalSection title="What the extension contacts">
        <p>
          {MUE_8_IS_OUT
            ? 'This is what every version since 7.1 does. What version 8 changed is below.'
            : 'This is what the versions in the browser stores do today.'}{' '}
          Any service that is contacted sees what every website you visit does, such as your IP
          address and browser.
        </p>
        <FeatureList items={features} />
      </LegalSection>

      <LegalSection title="Our own server">
        <LegalList
          items={[
            'Cloudflare, which runs our API, keeps technical records of requests for up to a week so we can find problems. They leave out what was asked for, such as the town in a weather request. They can include the browser that asked and roughly where it was.',
            'We don’t use them to work out who you are, and we don’t sell or share them.',
            'All requests are sent securely with HTTPS.',
          ]}
        />
      </LegalSection>

      <LegalSection title="Offline mode">
        <p>
          Turn on Offline mode under Advanced and Mue stops asking for photos, quotes, weather, news
          and the marketplace. It uses the photos and quotes that come with it instead. In version 7
          two things still load if you use them: icons of quick links, unless you give a link its
          own icon, and a font from Google Fonts.
        </p>
      </LegalSection>

      <LegalSection title={MUE_8_IS_OUT ? 'What version 8 changed' : 'What changes in Mue 8'}>
        <p>
          {MUE_8_IS_OUT
            ? 'From version 8, these features contact other services too.'
            : 'Version 8 isn’t in the browser stores yet. If you try it early, these features contact other services too.'}
        </p>
        <FeatureList items={addedIn8} />
      </LegalSection>

      <LegalSection title="This website">
        <FeatureList items={website} />
      </LegalSection>

      <LegalContact>We change this page when Mue changes what it contacts.</LegalContact>
    </LegalPage>
  );
}
