import type { Metadata } from 'next';

import {
  LegalCard,
  LegalContact,
  LegalList,
  LegalPage,
  LegalSection,
} from '@/app/(site)/_components/legal/LegalPage';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Policy | Mue',
  description: 'Learn how Mue handles your data and protects your privacy.',
};

const summary = [
  ['Stored on your device', 'Settings, backgrounds and other data live in your browser.'],
  ['Never shared', 'No personal information is shared with any third parties.'],
  ['Yours to switch off', 'Every feature that makes a request can be turned off.'],
] as const;

const widgets = [
  [
    'Weather',
    "The weather feature of Mue only stores your inputted location (or estimated when clicking on 'Auto') locally, and it is only sent in a request to get the current weather in your area through our opensource proxy server (proxy.muetab.com).",
  ],
  [
    'Background',
    'The photo map location feature of Mue will send a request with the information of the photo shown to Mapbox. The background feature requests to our API for a random image — only the background category and resolution are sent.',
  ],
  [
    'Quotes',
    'The quote feature requests to our API (api.muetab.com) to get a random quote. Your set quote language is sent in this request.',
  ],
  [
    'Quick Links',
    'When Quick Links is enabled, favicons are obtained from the DuckDuckGo favicon API. The only information sent is the URL you specified and this cannot be linked to you.',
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
  [
    'Marketplace',
    'The Marketplace tab requests to our API (marketplace.muetab.com) to get a list of products. No information apart from this is sent.',
  ],
] as const;

export default function PrivacyPage() {
  return (
    <LegalPage
      current="/privacy"
      title="Privacy policy"
      intro="Mue shares no personal information with any third parties and all of your settings, backgrounds and other data are stored locally via localStorage."
      meta="Last updated: 23 December 2026"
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

      <LegalSection title="Widget API requests">
        <LegalList
          items={[
            'No API request stores any identifiable information sent.',
            'All requests are sent securely with HTTPS.',
            'All features which make requests can be disabled in settings.',
          ]}
        />
      </LegalSection>

      <LegalSection title="What each widget sends">
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
          {widgets.map(([name, body]) => (
            <div key={name} className="contents">
              <dt className="font-semibold text-foreground">{name}</dt>
              <dd className="-mt-5 sm:mt-0">{body}</dd>
            </div>
          ))}
        </dl>
      </LegalSection>

      <LegalSection title="Offline mode">
        <p>
          Offline mode can be utilised to prevent requests to any of the services mentioned in this
          privacy policy.
        </p>
      </LegalSection>

      <LegalContact>We may update this privacy policy without notice at any time.</LegalContact>
    </LegalPage>
  );
}
