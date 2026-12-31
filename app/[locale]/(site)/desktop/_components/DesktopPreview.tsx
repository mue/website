'use client';

import { Shuffle } from 'lucide-react';

import Logo from '@/app/components/Logo';
import { FadeImage } from '@/app/components/ui/FadeImage';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { useI18n } from '@/app/lib/i18n/client';

const intervals = ['15m', '30m', '1h', '3h', '6h', '1d'];

export function DesktopPreview() {
  const { t } = useI18n();
  const photo = COVER_PHOTOS[3];
  const glass =
    'absolute bottom-3 h-12 rounded-xl bg-white/70 text-black backdrop-blur-[15px] dark:bg-black/70 dark:text-white';

  return (
    <figure
      role="img"
      aria-label={t('desktop.preview.label', {
        location: photo.location,
        photographer: photo.photographer,
      })}
      className="relative isolate flex min-h-[30rem] flex-col overflow-hidden rounded-xl shadow-[0_40px_80px_-32px_rgb(0_0_0/55%)]"
    >
      <FadeImage
        src={photo.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        preload
        fetchPriority="high"
        className="-z-10 object-cover"
      />

      <div className="mt-auto mr-3 mb-3 ml-auto w-[min(20.5rem,calc(100%-1.5rem))] overflow-hidden rounded-xl bg-white text-sm font-medium text-[#14110f] shadow-[0_16px_40px_-8px_rgb(0_0_0/60%)] dark:bg-[#151515] dark:text-[#f5f3f1]">
        <div className="relative h-[196px]">
          <FadeImage src={photo.src} alt="" fill sizes="20.5rem" className="object-cover" />
          <div className={`${glass} left-3 flex flex-col justify-center px-3`}>
            <span className="leading-tight">{photo.location}</span>
            <span className="text-xs leading-tight font-normal opacity-80">
              {t('widgets.photo_by', { photographer: photo.photographer })}
            </span>
          </div>
          <div className={`${glass} right-3 grid w-12 place-items-center`}>
            <Shuffle className="h-5 w-5" />
          </div>
        </div>

        <div className="px-4 pt-4 pb-4">
          <p>{t('desktop.preview.interval')}</p>
          <div className="mt-2.5 grid grid-cols-6 gap-1.5 text-center text-[0.8125rem]">
            {intervals.map((interval) => (
              <span
                key={interval}
                className={`rounded-full py-1.5 leading-[1.125rem] ${
                  interval === '1h'
                    ? 'bg-[#14110f] text-white dark:bg-[#f5f3f1] dark:text-[#151515]'
                    : 'bg-[#f5f5f5] text-[#5f5f5f] dark:bg-[#262626] dark:text-[#a0a0a0]'
                }`}
              >
                {interval}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-between border-t border-[#e7e3e9] px-4 py-3.5 text-[0.8125rem] text-[#5f5f5f] dark:border-[#2e2e2e] dark:text-[#a0a0a0]">
          <span>{t('desktop.preview.settings')}</span>
          <span>{t('desktop.preview.quit')}</span>
        </div>
      </div>

      <div className="flex h-10 items-center justify-end bg-black/60 px-5 backdrop-blur-md">
        <Logo className="h-5 w-5" />
      </div>
    </figure>
  );
}
