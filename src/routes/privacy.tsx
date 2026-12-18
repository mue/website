import { createFileRoute, Link } from '@tanstack/react-router';


import { ContentSection } from '@/components/shared/content-section';
import { BulletList } from '@/components/shared/bullet-list';

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      { title: 'Privacy Policy | Mue' },
      {
        name: 'description',
        content: 'Learn how Mue handles your data and protects your privacy.',
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-hidden">

      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <header className="mb-14 border-b border-border pb-10">
          <h1 className="font-display text-balance text-[2.5rem] text-foreground sm:text-[3.5rem]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: September 8, 2024
          </p>
        </header>

        <div className="space-y-10">
          <ContentSection title="Introduction">
            <p>
              Mue shares no personal information with any third parties and all of your settings,
              backgrounds and other data are stored locally via localStorage.
            </p>
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="Widget API Requests">
            <BulletList
              items={[
                'No API request stores any identifiable information sent.',
                'All requests are sent securely with HTTPS.',
                'All features which make requests can be disabled in settings.',
              ]}
            />
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="Weather Widget" titleSize="md">
            <p>
              The weather feature of Mue only stores your inputted location (or estimated when
              clicking on &apos;Auto&apos;) locally, and it is only sent in a request to get the
              current weather in your area through our opensource proxy server (proxy.muetab.com).
            </p>
          </ContentSection>

          <ContentSection title="Background Widget" titleSize="md">
            <p>
              The photo map location feature of Mue will send a request with the information of the
              photo shown to Mapbox. The background feature requests to our API for a random image —
              only the background category and resolution are sent.
            </p>
          </ContentSection>

          <ContentSection title="Quote Widget" titleSize="md">
            <p>
              The quote feature requests to our API (api.muetab.com) to get a random quote. Your set
              quote language is sent in this request.
            </p>
          </ContentSection>

          <ContentSection title="Quick Links Widget" titleSize="md">
            <p>
              When Quick Links is enabled, favicons are obtained from the DuckDuckGo favicon API.
              The only information sent is the URL you specified and this cannot be linked to you.
            </p>
          </ContentSection>

          <ContentSection title="Marketplace" titleSize="md">
            <p>
              The Marketplace tab requests to our API (marketplace.muetab.com) to get a list of
              products. No information apart from this is sent.
            </p>
          </ContentSection>

          <ContentSection title="Offline Mode" titleSize="md">
            <p>
              Offline mode can be utilised to prevent requests to any of the services mentioned in
              this privacy policy.
            </p>
          </ContentSection>

          <div className="h-px bg-border" />

          <div className="flex items-start gap-3 rounded-md border border-border bg-muted/30 p-5">
            <p className="text-sm text-muted-foreground">
              We may update this privacy policy without notice at any time. Questions?{' '}
              <Link
                to="/contact"
                className="text-foreground underline decoration-transparent underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Get in touch.
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
