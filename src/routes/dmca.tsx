import { createFileRoute, Link } from '@tanstack/react-router';


import { ContentSection } from '@/components/shared/content-section';
import { BulletList } from '@/components/shared/bullet-list';

export const Route = createFileRoute('/dmca')({
  head: () => ({
    meta: [
      { title: 'DMCA | Mue' },
      {
        name: 'description',
        content: 'Digital Millennium Copyright Act (DMCA) policy and takedown procedures for Mue.',
      },
    ],
  }),
  component: DMCAPage,
});

function DMCAPage() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] overflow-hidden">

      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <header className="mb-14 border-b border-border pb-10">
          <h1 className="font-display text-balance text-[2.5rem] text-foreground sm:text-[3.5rem]">
            DMCA Policy
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: October 1, 2025
          </p>
        </header>

        <div className="space-y-10">
          <ContentSection title="Overview">
            <p>
              Mue respects the intellectual property rights of others and expects its users to do
              the same. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we
              will respond expeditiously to claims of copyright infringement.
            </p>
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="Filing a DMCA Notice">
            <p>
              If you believe that your copyrighted work has been copied in a way that constitutes
              copyright infringement and is accessible via the Mue service, please notify our
              copyright agent. Your DMCA notice must include:
            </p>
            <BulletList
              items={[
                'A physical or electronic signature of the copyright owner or authorised person.',
                'Identification of the copyrighted work claimed to have been infringed.',
                'Identification of the material that is claimed to be infringing.',
                'Your contact information, including your address, telephone number, and email address.',
                'A statement of good faith belief that use of the material is not authorised.',
                'A statement that the information is accurate, under penalty of perjury.',
              ]}
            />
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="How to Submit">
            <p>Please submit your DMCA notice to our designated copyright agent:</p>
            <div className="mt-4 rounded-md border border-border bg-muted/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Email
              </p>
              <a
                href="mailto:hello@muetab.com"
                className="mt-1 block font-mono text-foreground underline underline-offset-2"
              >
                hello@muetab.com
              </a>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Subject line
              </p>
              <p className="mt-1 font-mono text-sm text-foreground">DMCA Takedown Request</p>
            </div>
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="Counter-Notification">
            <p>
              If you believe that your content that was removed is not infringing, you may send a
              counter-notice including:
            </p>
            <BulletList
              items={[
                'Your physical or electronic signature.',
                'Identification of the content that has been removed.',
                'A statement of good faith belief that the content was removed by mistake.',
                'Your name, address, telephone number, and email address.',
                'A statement that you consent to the jurisdiction of the federal court.',
              ]}
            />
          </ContentSection>

          <div className="h-px bg-border" />

          <ContentSection title="Repeat Infringers">
            <p>
              Mue reserves the right to terminate user accounts or remove content from users who are
              repeat infringers of copyright.
            </p>
          </ContentSection>

          <ContentSection title="Marketplace Content">
            <p>
              All content submitted to the Mue marketplace must respect intellectual property
              rights. Content found to be infringing will be removed promptly upon receipt of a
              valid DMCA notice.
            </p>
          </ContentSection>

          <div className="h-px bg-border" />

          <div className="rounded-md border border-border bg-muted/30 p-5">
            <p className="text-sm text-muted-foreground">
              We may update this policy without notice at any time. Questions?{' '}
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
