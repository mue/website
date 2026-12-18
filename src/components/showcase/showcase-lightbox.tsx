import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import { type ShowcaseItem, formatShowcaseDate } from '@/lib/showcase';

type ShowcaseLightboxProps = {
  items: ShowcaseItem[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

const control =
  'grid h-12 w-12 cursor-pointer place-items-center rounded-xl bg-black/70 text-white shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] transition-colors hover:bg-black/85';

/** Full-screen view of one setup, captioned in the extension's glass style. */
export function ShowcaseLightbox({ items, index, onIndexChange }: ShowcaseLightboxProps) {
  const item = index !== null ? items[index] : null;
  const go = (step: number) =>
    index !== null && onIndexChange((index + step + items.length) % items.length);

  return (
    <DialogPrimitive.Root open={item !== null} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/95" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
          }}
          className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98] fixed inset-0 z-50 flex flex-col p-3 text-white outline-none sm:p-6"
        >
          {item && index !== null && (
            <>
              <div className="flex items-center justify-between gap-4">
                <p className="tabular text-sm text-white/70">
                  {index + 1} of {items.length}
                </p>
                <DialogPrimitive.Close className={control} aria-label="Close">
                  <X className="h-5 w-5" />
                </DialogPrimitive.Close>
              </div>

              <div className="relative my-3 min-h-0 flex-1 sm:my-4">
                <img
                  key={item.id}
                  src={item.imageUrl}
                  alt={`${item.author}'s Mue setup${item.description ? `: ${item.description}` : ''}`}
                  className="animate-in fade-in absolute inset-0 h-full w-full object-contain duration-300"
                />
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className={`${control} absolute top-1/2 left-0 -translate-y-1/2 sm:left-2`}
                      aria-label="Previous setup"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className={`${control} absolute top-1/2 right-0 -translate-y-1/2 sm:right-2`}
                      aria-label="Next setup"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              <div className="mx-auto flex w-full max-w-4xl flex-wrap items-end justify-between gap-x-8 gap-y-3 rounded-xl bg-black/70 px-5 py-4 shadow-[0_0_0_1px_#484848] backdrop-blur-[15px]">
                <div className="min-w-0">
                  <DialogPrimitive.Title className="text-lg leading-tight font-medium">
                    {item.author}
                    {item.discordUsername && (
                      <span className="ml-2 text-sm font-light text-[#a0a0a0]">
                        @{item.discordUsername}
                      </span>
                    )}
                  </DialogPrimitive.Title>
                  {item.description && (
                    <p className="mt-1 text-sm font-light text-[#a0a0a0]">{item.description}</p>
                  )}
                </div>
                <p className="text-sm text-[#a0a0a0]">
                  {item.tags && item.tags.length > 0 && <>{item.tags.join(' · ')} · </>}
                  <time dateTime={item.createdAt}>{formatShowcaseDate(item.createdAt)}</time>
                </p>
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
