'use client';

import Link from '@/app/components/Link';
import { useSearchParams } from 'next/navigation';

import { useGlide } from '@mue/ui/motion';
import { TabLine } from '@mue/ui/tabs';
import { Camera, Monitor } from 'lucide-react';
import { useI18n } from '@/app/lib/i18n/client';

const tabs = [
  { id: 'setups', href: '/showcase', view: null, icon: Monitor },
  { id: 'photography', href: '/showcase?view=photography', view: 'photography', icon: Camera },
] as const;

export function GalleryTabs() {
  const view = useSearchParams().get('view') === 'photography' ? 'photography' : null;
  const glide = useGlide();
  const { t } = useI18n();

  return (
    <nav aria-label={t('showcase.tabs.label')} className="mt-8 flex gap-7 border-b border-border">
      {tabs.map(({ id, href, view: own, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          scroll={false}
          aria-current={own === view ? 'page' : undefined}
          className="relative -mb-px inline-flex items-center gap-2 py-3 font-semibold text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
        >
          <Icon className="size-4" aria-hidden="true" />
          {t(`showcase.tabs.${id}`)}

          {own === view && (
            <span className="absolute -inset-x-3 inset-y-0">
              <TabLine glide={glide} />
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
