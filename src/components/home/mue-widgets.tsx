import { MdContentCopy, MdIosShare, MdPerson, MdStarBorder } from 'react-icons/md';

import { cn } from '@/lib/utils';

/*
 * Replicas of the Mue extension's own widgets, in its dark theme
 * (mue/src/scss/_variables.scss %basic): rgb(0 0 0 / 70%) glass, 15px blur,
 * 12px radius, 1px #484848 ring, sub text #a0a0a0.
 */
const glass =
  'rounded-xl bg-black/70 text-white shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] [text-shadow:none]';

/** features/quote/components/AuthorInfo.jsx: image, author, occupation, quote buttons. */
export function MueAuthorCard({
  author,
  occupation,
  className,
}: {
  author: string;
  occupation?: string;
  className?: string;
}) {
  return (
    <div className={cn(glass, 'flex h-[70px] items-center text-left font-light', className)}>
      <span className="grid h-full w-[70px] shrink-0 place-items-center rounded-l-xl bg-black/40 shadow-[0_0_0_1px_#484848]">
        <MdPerson className="h-7 w-7 text-white/80" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col justify-center px-5">
        <span className="truncate text-[18px] leading-tight">{author}</span>
        {occupation && (
          <span className="truncate text-sm leading-tight text-[#a0a0a0]">{occupation}</span>
        )}
      </span>
      <span aria-hidden="true" className="hidden items-center gap-2.5 pr-5 sm:flex">
        {[MdContentCopy, MdIosShare, MdStarBorder].map((Icon, i) => (
          <span key={i} className="rounded-xl bg-[#222] p-[11px] shadow-[0_0_0_1px_#484848]">
            <Icon className="h-[1.1rem] w-[1.1rem]" />
          </span>
        ))}
      </span>
    </div>
  );
}

/**
 * The compact location map from features/background/components/LocationMap.jsx:
 * 53px square, 7px radius, dark-matter colours, 8px marker dot on the photo's spot.
 * `path` is coastline from Natural Earth (public domain), projected so the spot is centred.
 */
function CompactMap({ path }: { path: string }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-[53px] w-[53px] shrink-0 overflow-hidden rounded-[7px] shadow-[0_0_0_1px_rgb(255_255_255/28%)]"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full bg-[#111]">
        <path d={path} fill="#2c2c2c" stroke="#444" strokeWidth="0.8" strokeLinejoin="round" />
      </svg>
      <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white/95 bg-[#2d3e5f] shadow-[0_0_0_1px_rgb(0_0_0/20%)]" />
    </span>
  );
}

/** features/background/components/PhotoInformation.jsx: map, location title, "Photo by" credit. */
export function MuePhotoInfo({
  location,
  photographer,
  mapPath,
  className,
}: {
  location: string;
  photographer: string;
  mapPath?: string;
  className?: string;
}) {
  return (
    <div className={cn(glass, 'flex min-w-0 items-center gap-3.5 px-[18px] py-[14px]', className)}>
      {mapPath && <CompactMap path={mapPath} />}
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="truncate text-[18px] leading-tight font-medium">{location}</span>
        {photographer && (
          <span className="truncate text-sm leading-tight font-light text-[#a0a0a0]">
            Photo by {photographer}
          </span>
        )}
      </span>
    </div>
  );
}

/** components/Form/Settings/Switch: 52×32 track, 24px thumb, link colour when on. */
export function MueSwitch({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative h-8 w-[52px] shrink-0 rounded-2xl',
        checked ? 'bg-[#ff5c25]' : 'bg-[#262626]',
      )}
    >
      <span
        className={cn(
          'absolute top-1 left-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_4px_rgb(0_0_0/20%)]',
          checked && 'translate-x-5',
        )}
      />
    </span>
  );
}
