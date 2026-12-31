import type { Metadata } from 'next';

import {
  LegalCard,
  LegalContact,
  LegalList,
  LegalPage,
  LegalSection,
} from '@/app/[locale]/(site)/_components/legal/LegalPage';

export const metadata: Metadata = {
  alternates: { canonical: '/dmca' },
  title: 'DMCA | Mue',
  description: 'Digital Millennium Copyright Act (DMCA) policy and takedown procedures for Mue.',
};

export default function DMCAPage() {
  return (
    <LegalPage
      current="/dmca"
      title="DMCA policy"
      intro="Mue respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we will respond expeditiously to claims of copyright infringement."
      meta="Last updated: 1 October 2025"
    >
      <LegalSection title="Filing a DMCA notice">
        <p>
          If you believe that your copyrighted work has been copied in a way that constitutes
          copyright infringement and is accessible via the Mue service, please notify our copyright
          agent. Your DMCA notice must include:
        </p>
        <LegalList
          ordered
          items={[
            'A physical or electronic signature of the copyright owner or authorised person.',
            'Identification of the copyrighted work claimed to have been infringed.',
            'Identification of the material that is claimed to be infringing.',
            'Your contact information, including your address, telephone number, and email address.',
            'A statement of good faith belief that use of the material is not authorised.',
            'A statement that the information is accurate, under penalty of perjury.',
          ]}
        />
      </LegalSection>

      <LegalSection title="How to submit">
        <p>Please submit your DMCA notice to our designated copyright agent:</p>
        <LegalCard>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="plate-caption">Email</dt>
              <dd className="mt-1">
                <a
                  href="mailto:hello@muetab.com"
                  className="font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  hello@muetab.com
                </a>
              </dd>
            </div>

            <div>
              <dt className="plate-caption">Subject line</dt>
              <dd className="mt-1 font-semibold text-foreground">DMCA Takedown Request</dd>
            </div>
          </dl>
        </LegalCard>
      </LegalSection>

      <LegalSection title="Counter-notification">
        <p>
          If you believe that your content that was removed is not infringing, you may send a
          counter-notice including:
        </p>
        <LegalList
          ordered
          items={[
            'Your physical or electronic signature.',
            'Identification of the content that has been removed.',
            'A statement of good faith belief that the content was removed by mistake.',
            'Your name, address, telephone number, and email address.',
            'A statement that you consent to the jurisdiction of the federal court.',
          ]}
        />
      </LegalSection>

      <LegalSection title="Repeat infringers">
        <p>
          Mue reserves the right to terminate user accounts or remove content from users who are
          repeat infringers of copyright.
        </p>
      </LegalSection>

      <LegalSection title="Marketplace content">
        <p>
          All content submitted to the Mue marketplace must respect intellectual property rights.
          Content found to be infringing will be removed promptly upon receipt of a valid DMCA
          notice.
        </p>
      </LegalSection>

      <LegalContact>We may update this policy without notice at any time.</LegalContact>
    </LegalPage>
  );
}
