import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';

import { ArrowUpRight } from 'lucide-react';

import { GitHubIcon } from '@/app/components/BrandIcons';
import {
  LegalCard,
  LegalContact,
  LegalPage,
  LegalSection,
} from '@/app/(site)/_components/legal/LegalPage';
import { CopyButton } from '@/app/components/ui/CopyButton';

async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export const metadata: Metadata = {
  alternates: { canonical: '/license' },
  title: 'License | Mue',
  description: 'Learn about the open source licenses used in Mue.',
};

type License = {
  title: string;
  license: string;
  description: string;
  copyrights: { label?: string; years: string; holder: string }[];
  links: { label: string; href: string }[];
};

export default async function LicensePage() {
  const currentYear = await getCurrentYear();
  const licenses: License[] = [
    {
      title: 'Extension & website',
      license: 'BSD-3-Clause',
      description:
        "The Mue Tab extension and this website are licensed under the BSD-3-Clause License. This means you're free to use, modify, and distribute the code, as long as you give appropriate credit.",
      copyrights: [
        { years: `2019-${currentYear}`, holder: 'The Mue Authors' },
        { years: '2018-2019', holder: 'David Ralph' },
      ],
      links: [
        { label: 'Extension license', href: 'https://github.com/mue/mue/blob/main/LICENSE' },
        { label: 'Website license', href: 'https://github.com/mue/website' },
      ],
    },
    {
      title: 'API & Marketplace',
      license: 'MIT',
      description: 'The Mue API and Marketplace are licensed under the MIT License.',
      copyrights: [
        { label: 'API', years: `2019-${currentYear}`, holder: 'The Mue Authors' },
        { label: 'Marketplace', years: `2020-${currentYear}`, holder: 'The Mue Authors' },
      ],
      links: [
        { label: 'API license', href: 'https://github.com/mue/api' },
        { label: 'Marketplace license', href: 'https://github.com/mue/marketplace' },
      ],
    },
  ];

  return (
    <LegalPage
      current="/license"
      title="License"
      intro="Mue is open source and free to use. All of our code is publicly available on GitHub."
    >
      <div className="space-y-4">
        {licenses.map((item) => (
          <LegalCard
            key={item.title}
            className="grid gap-8 sm:p-8 md:grid-cols-[minmax(0,1fr)_16rem] md:items-start"
          >
            <div>
              <p className="plate-caption">{item.title}</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-brand-ink">
                {item.license}
              </h2>
              <p className="mt-4 text-muted-foreground">{item.description}</p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand-ink"
                  >
                    <GitHubIcon className="size-4" />
                    {link.label}
                    <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <ul className="space-y-4 rounded-lg bg-background p-5">
              {item.copyrights.map(({ label, years, holder }) => {
                const text = `Copyright (c) ${years} ${holder}`;
                return (
                  <li key={text} className="group flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">{holder}</p>
                      <p className="plate-caption tabular mt-0.5">
                        {label && <>{label} · </>}© {years.replace('-', '–')}
                      </p>
                    </div>
                    <CopyButton
                      text={text}
                      size="icon"
                      className="size-8 shrink-0 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                    />
                  </li>
                );
              })}
            </ul>
          </LegalCard>
        ))}
      </div>

      <LegalSection title="Why open source?">
        <p>
          Mue is built by the community, for the community. Every line of code is open for
          inspection, and we welcome contributions from developers worldwide.
        </p>
      </LegalSection>

      <LegalContact>Want to reuse Mue&apos;s code or assets?</LegalContact>
    </LegalPage>
  );
}
