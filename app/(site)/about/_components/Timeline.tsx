import Link from 'next/link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight } from 'lucide-react';

import { FadeImage } from '@/app/components/ui/FadeImage';

import { cn } from '@/app/lib/utils';

import { timeline } from '../timeline';

export function Timeline() {
  return (
    <ol>
      {timeline.map(({ year, title, text, image, post }, index) => {
        const last = index === timeline.length - 1;

        return (
          <li
            key={year}
            className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5 sm:gap-x-8 lg:grid-cols-[9rem_1.25rem_minmax(0,1fr)] lg:gap-x-10"
          >
            <p className="font-display hidden text-right text-4xl text-muted-foreground lg:block">
              {year}
            </p>

            <div aria-hidden="true" className="relative flex justify-center">
              {!last && (
                <span
                  className={cn(
                    'absolute top-2 -bottom-2 w-0.5',
                    index === timeline.length - 2
                      ? 'bg-linear-to-b from-brand to-brand/20'
                      : 'bg-brand',
                  )}
                />
              )}
              <span
                className={cn(
                  'relative mt-2 size-5 rounded-full border-4 border-brand bg-background',
                  last && 'border-dashed',
                )}
              />
            </div>

            <div
              className={cn(
                image ? 'grid gap-6 md:grid-cols-2 md:gap-10' : 'max-w-xl',
                !last && (image ? 'pb-16 sm:pb-20' : 'pb-12 sm:pb-14'),
              )}
            >
              <div>
                <p className="font-display mb-2 text-2xl text-brand-ink lg:hidden">{year}</p>
                <h3 className="text-2xl font-semibold lg:mt-0.5">{title}</h3>
                <p className="mt-3 text-pretty text-muted-foreground">{text}</p>

                {post && (
                  <Link
                    href={post as any}
                    className="group mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Read the post
                    <ArrowRight
                      className={cn('size-4 text-brand-ink', nudgeStyles.forward)}
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>

              {image && (
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted shadow-[0_0_0_1px_var(--border)]">
                  <FadeImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 26rem, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
