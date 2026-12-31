'use client';

import { type ReactNode, useState } from 'react';
import Image from 'next/image';

import {
  Check,
  Cloud,
  Info,
  Maximize,
  MapPin,
  NotebookPen,
  RotateCw,
  Search,
  Settings,
  UserRound,
} from 'lucide-react';

import { DiscordIcon, GitHubIcon, RedditIcon } from '@/app/components/BrandIcons';
import Logo from '@/app/components/Logo';

import { cn } from '@/app/lib/utils';

import type { ExhibitId } from '../../timeline';

import { LANGUAGES, type Photo, photoOf, pick, QUOTES } from './archive';
import { Movable } from './Movable';
import { greetingKey, type Now, partOfDay, twelveHours, two, useNow } from './use-now';

import './history.css';
import { useI18n } from '@/app/lib/i18n/client';
import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';

type EraProps = { turn: number; now: Now; photo: Photo | null };

const roboto = { fontFamily: "'Roboto 2018', Roboto, sans-serif" };
const softShadow = '[text-shadow:0_0_1.5em_rgb(0_0_0/0.3)]';
const middle = 'absolute inset-0 flex flex-col items-center justify-center text-center';
const card =
  'rounded-[0.75em] bg-black/70 shadow-[0_0_0_1px_#484848] backdrop-blur-[0.9em] [text-shadow:none]';

function VelonTimes() {
  const { t } = useI18n();
  return <span className="sr-only">{t('about.exhibits.velon')}</span>;
}

function BlobbIt() {
  const { t } = useI18n();
  return (
    <>
      <div className="absolute inset-0 grid animate-[page-out_1ms_1s_forwards] place-items-center">
        <div className="size-[9.5em] animate-[spin_1.5s_linear_infinite] rounded-full border-[1em] border-[#f3f3f3] border-t-[#e67e22]" />
      </div>

      <div className="absolute inset-x-0 top-0 flex animate-[fade-up_0.6s_1s_both] justify-center">
        <Image
          src="/history/forecast.webp"
          alt={t('about.exhibits.forecast')}
          width={460}
          height={590}
          className="h-auto w-[28.75em]"
        />
      </div>
    </>
  );
}

function First({ now }: EraProps) {
  const { t } = useI18n();
  return (
    <div style={roboto} className="absolute inset-0 text-center font-light">
      <p className="absolute inset-x-0 top-[21%] text-[8.3em] leading-none">
        {now.hours}:{two(now.minutes)}
      </p>
      <p className="absolute inset-x-0 top-[53%] text-[5.6em] leading-none">
        {t(greetingKey(now))}
      </p>
      <p className="absolute inset-x-[8%] bottom-[4%] text-[1.4em]">
        &quot;{QUOTES[2].text}&quot; - {QUOTES[2].author}
      </p>
    </div>
  );
}

function VersionOne({ turn, now }: EraProps) {
  const { t } = useI18n();
  const { text, author } = pick(QUOTES, turn);

  return (
    <div style={roboto} className="absolute inset-0 flex flex-col items-center justify-around">
      <p className="text-[2.9em] drop-shadow-[0.06em_0.06em_0_#111111cc]">
        {t.locale === DEFAULT_LOCALE
          ? t(greetingKey(now)).replace(/ ./, (letter) => letter.toLowerCase())
          : t(greetingKey(now))}
      </p>
      <p className="tabular text-[10em] leading-none drop-shadow-[0.035em_0.035em_0_#111111cc]">
        {two(now.hours)}:{two(now.minutes)}:{two(now.seconds)}
      </p>
      <div className="w-[24em] text-center text-[1.3em] drop-shadow-[0.08em_0.08em_0_#111111cc]">
        <p className="leading-tight">“{text}”</p>
        <p className="mt-[0.2em] text-[0.83em] italic">{author}</p>
      </div>
    </div>
  );
}

function SearchBox() {
  const { t } = useI18n();
  return (
    <span className="absolute top-[1.6em] left-[1.6em] w-[12em] border-[0.14em] border-white px-[0.8em] py-[0.6em] text-[1.05em] leading-none shadow-[0_0_1.5em_rgb(0_0_0/0.3)]">
      {t('about.exhibits.search')}
    </span>
  );
}

function Credit({ photo }: { photo: Photo | null }) {
  const { t } = useI18n();
  return (
    <p className="absolute bottom-[1.4em] left-[1.4em] flex items-center gap-[0.5em] text-[1.25em]">
      <MapPin className="size-[1.1em] fill-current" />{' '}
      {t('widgets.photo_by', { photographer: photo?.photographer ?? '' })}
    </p>
  );
}

type Parts = { time: boolean; greeting: boolean; quote: boolean; search: boolean };

const EVERYTHING: Parts = { time: true, greeting: true, quote: true, search: true };

function RoundedPage({ turn, now, photo, parts }: EraProps & { parts: Parts }) {
  const { t } = useI18n();
  const { text, author } = pick(QUOTES, turn + 1);
  const { time, half } = twelveHours(now);

  return (
    <div className={cn('absolute inset-0', softShadow)}>
      {parts.search && <SearchBox />}

      <div className={middle}>
        {parts.greeting && <p className="text-[2.5em]">{t(greetingKey(now))}</p>}
        {parts.time && (
          <p className="tabular text-[6em] leading-[1.2]">
            {time}
            <span className="text-[0.5em]">{half}</span>
          </p>
        )}
        {parts.quote && (
          <>
            <p className="mt-[0.7em] w-[26em] text-[1.4em]">“{text}”</p>
            <p className="mt-[0.7em] text-[1.4em]">{author}</p>
          </>
        )}
      </div>

      <Credit photo={photo} />
    </div>
  );
}

const SWITCHES = [
  ['time', 'about.exhibits.time'],
  ['greeting', 'about.exhibits.greeting'],
  ['quote', 'about.exhibits.quote'],
  ['search', 'about.exhibits.search_bar'],
] as const;

function VersionThree(props: EraProps) {
  const { t } = useI18n();
  const [parts, setParts] = useState(EVERYTHING);
  const [open, setOpen] = useState(true);

  return (
    <>
      <RoundedPage {...props} parts={parts} />

      <div className="absolute top-[1.5em] right-[1.8em] flex items-center gap-[1.2em] drop-shadow-[0_3px_3px_rgb(0_0_0/0.4)]">
        <Info className="size-[1.8em]" aria-hidden="true" />
        <RotateCw className="size-[1.8em]" aria-hidden="true" />
        <button
          type="button"
          aria-label={t('about.exhibits.settings')}
          onClick={() => setOpen(!open)}
        >
          <Settings className="size-[2.2em]" />
        </button>
      </div>

      {open && (
        <div className="absolute top-[5.5em] right-[1.8em] w-[23em] animate-page-in rounded-[0.4em] bg-[#2f3542] p-[1.8em] shadow-2xl">
          <p className="text-[2em] leading-tight font-semibold">{t('about.exhibits.settings')}</p>

          {SWITCHES.map(([part, label]) => (
            <button
              key={part}
              type="button"
              role="switch"
              aria-checked={parts[part]}
              onClick={() => setParts({ ...parts, [part]: !parts[part] })}
              className="mt-[1.1em] flex w-full items-center justify-between"
            >
              <span className="text-[1.45em]">{t(label)}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-[2em] w-[3.6em] items-center rounded-full p-[0.25em] transition-colors duration-300',
                  parts[part] ? 'bg-linear-to-r from-[#ffb032] to-[#dd3b67]' : 'bg-[#ccc]',
                )}
              >
                <span
                  className={cn(
                    'size-[1.5em] rounded-full bg-white transition-[translate] duration-300',
                    parts[part] && 'translate-x-[1.6em]',
                  )}
                />
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function VersionFive({ turn, now, photo }: EraProps) {
  const { t } = useI18n();
  const { text, author } = pick(QUOTES, turn + 1);

  return (
    <div className={cn('absolute inset-0', softShadow)}>
      <p className="absolute top-[1.5em] left-[1.5em] flex items-center gap-[0.8em] text-[1.1em]">
        <Search className="size-[1.4em]" aria-hidden="true" />
        <span className="w-[9em] rounded-full bg-white/35 px-[1em] py-[0.4em]">
          {t('about.exhibits.search')}
        </span>
      </p>

      <div className="absolute top-[1.5em] right-[1.6em] flex gap-[1.1em]" aria-hidden="true">
        {[Maximize, NotebookPen, RotateCw, Settings].map((Icon, index) => (
          <Icon key={index} className="size-[1.7em]" />
        ))}
      </div>

      <div className="absolute top-[4.6em] right-[1.6em] w-[17em] rounded-[0.8em] bg-white p-[1em] text-black shadow-xl [text-shadow:none]">
        <p className="flex items-center gap-[0.5em] text-[1.3em] font-semibold">
          <NotebookPen className="size-[1.1em]" aria-hidden="true" />
          {t('about.exhibits.notes')}
        </p>
        <textarea
          aria-label={t('about.exhibits.note_label')}
          placeholder={t('about.exhibits.note_placeholder')}
          rows={4}
          className="mt-[0.5em] block w-full resize-none bg-transparent text-[1.15em] outline-none placeholder:text-black/50"
        />
      </div>

      <div className={middle}>
        <p className="text-[2.5em]">{t(greetingKey(now))}</p>
        <p className="tabular text-[5.6em] leading-[1.25] font-semibold">
          {two(now.hours)}:{two(now.minutes)}
        </p>
        <div className="mt-[0.8em] flex gap-[1.2em]" aria-hidden="true">
          <Logo className="size-[2.4em]" />
          <DiscordIcon className="size-[2.4em]" />
          <GitHubIcon className="size-[2.4em]" />
          <RedditIcon className="size-[2.4em]" />
        </div>
        <p className="mt-[1.1em] w-[28em] text-[1.35em]">“{text}”</p>
        <p className="mt-[0.5em] text-[1.35em]">{author}</p>
      </div>

      <div className="absolute right-[1.8em] bottom-[1.6em] text-right">
        <p className="flex items-center justify-end gap-[0.3em] text-[2em]">
          <Cloud className="size-[1.1em]" aria-hidden="true" /> 6°C
        </p>
        <p className="text-[1.2em]">London</p>
      </div>

      <Credit photo={photo} />
    </div>
  );
}

function ModernCorners({ photo }: { photo: Photo | null }) {
  const { t } = useI18n();
  return (
    <>
      <div className="absolute top-[1.5em] left-[1.5em] flex gap-[0.6em]" aria-hidden="true">
        <span className={cn(card, 'grid size-[3em] place-items-center')}>
          <Search className="size-[1.3em]" />
        </span>
        <span className={cn(card, 'flex h-[3em] w-[17em] items-center px-[1.2em]')}>
          <span className="text-[1.15em]">{t('about.exhibits.search')}</span>
        </span>
      </div>

      <div className="absolute top-[1.5em] right-[1.5em] flex gap-[0.6em]" aria-hidden="true">
        {[Maximize, NotebookPen, RotateCw, Settings].map((Icon, index) => (
          <span key={index} className={cn(card, 'grid size-[3em] place-items-center')}>
            <Icon className="size-[1.4em]" />
          </span>
        ))}
      </div>

      <div
        className={cn(
          card,
          'absolute bottom-[1.5em] left-[1.5em] flex items-center gap-[1em] p-[0.9em] pr-[2em]',
        )}
      >
        <span className="grid size-[3em] place-items-center rounded-[0.5em] bg-white/10">
          <MapPin className="size-[1.5em] fill-current" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[1.2em] leading-tight">{photo?.location}</span>
          <span className="block text-[0.95em] text-white/60">
            {t('widgets.photo_by', { photographer: photo?.photographer ?? '' })}
          </span>
        </span>
      </div>
    </>
  );
}

function AuthorCard({ author }: { author: string }) {
  return (
    <div className={cn(card, 'flex items-center gap-[1em] p-[0.7em] pr-[2em] text-left')}>
      <span className="grid size-[3em] place-items-center rounded-[0.5em] bg-white/10">
        <UserRound className="size-[1.6em]" aria-hidden="true" />
      </span>
      <span className="text-[1.25em]">{author}</span>
    </div>
  );
}

function ModernMiddle({
  turn,
  now,
  words,
  lang,
}: {
  turn: number;
  now: Now;
  words?: string;
  lang?: string;
}) {
  const { t } = useI18n();
  const { text, author } = pick(QUOTES, turn + 1);

  return (
    <div className={cn(middle, softShadow)}>
      <p lang={lang} className="text-[2.7em] font-semibold">
        {words ?? t(greetingKey(now))}
      </p>
      <p className="tabular text-[6.4em] leading-[1.2] font-bold">
        {two(now.hours)}:{two(now.minutes)}
      </p>
      <p className="mt-[0.5em] mb-[0.9em] w-[34em] text-[1.35em]">“{text}”</p>
      <AuthorCard author={author} />
    </div>
  );
}

const TASKS = ['redraw', 'list', 'tell'] as const;

function VersionSeven({ turn, now, photo }: EraProps) {
  const { t } = useI18n();
  const [done, setDone] = useState([true, true, false]);

  return (
    <>
      <ModernCorners photo={photo} />
      <ModernMiddle turn={turn} now={now} />

      <div className={cn(card, 'absolute top-[5.4em] right-[1.5em] w-[20em] p-[1.2em]')}>
        <p className="text-[1.35em] font-semibold">{t('about.exhibits.todo')}</p>

        {TASKS.map((task, index) => (
          <button
            key={task}
            type="button"
            role="checkbox"
            aria-checked={done[index]}
            onClick={() => setDone(done.map((was, other) => (other === index ? !was : was)))}
            className="mt-[0.9em] flex w-full items-center gap-[0.8em] text-left"
          >
            <span
              aria-hidden="true"
              className={cn(
                'grid size-[1.6em] shrink-0 place-items-center rounded-[0.35em] border-[0.12em]',
                done[index] ? 'border-brand bg-brand text-ink' : 'border-white/60',
              )}
            >
              {done[index] && <Check className="size-[1.1em]" strokeWidth={3} />}
            </span>
            <span className={cn('text-[1.15em]', done[index] && 'text-white/50 line-through')}>
              {t(`about.exhibits.tasks.${task}`)}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function VersionSevenFive({ turn, now, photo }: EraProps) {
  const { lang, greetings } = pick(LANGUAGES, turn);

  return (
    <>
      <ModernCorners photo={photo} />
      <ModernMiddle turn={turn} now={now} words={greetings[partOfDay(now)]} lang={lang} />
    </>
  );
}

function MueEight({ now }: EraProps) {
  const { t } = useI18n();
  return (
    <div className={cn('absolute inset-0', softShadow)}>
      <Movable label={t('about.exhibits.clock')} start={[4, 13]}>
        <p className="tabular text-[8.5em] leading-none font-bold">
          {two(now.hours)}:{two(now.minutes)}
        </p>
        <p className="mt-[0.4em] text-[2.3em] leading-none">{t(greetingKey(now))}</p>
      </Movable>

      <Movable label={t('about.exhibits.quick_links')} start={[4, 57]}>
        <span className="flex gap-[0.8em]" aria-hidden="true">
          {[Logo, DiscordIcon, GitHubIcon, RedditIcon].map((Icon, index) => (
            <span
              key={index}
              className="grid size-[4em] place-items-center rounded-[0.9em] bg-white text-black"
            >
              <Icon className="size-[2.2em]" />
            </span>
          ))}
        </span>
      </Movable>

      <Movable label={t('about.exhibits.quote')} start={[63, 63]}>
        <p className={cn(card, 'w-[17em] p-[1em] text-[1.35em] leading-snug')}>
          “It does not matter how slowly you go as long as you do not stop.”
          <span className="mt-[0.4em] block text-white/60">Confucius</span>
        </p>
      </Movable>
    </div>
  );
}

const ERAS: Record<ExhibitId, (props: EraProps) => ReactNode> = {
  'velon-times': VelonTimes,
  blobbit: BlobbIt,
  first: First,
  'version-1': VersionOne,
  'version-2': (props) => <RoundedPage {...props} parts={EVERYTHING} />,
  'version-3': VersionThree,
  'version-5': VersionFive,
  'version-7': VersionSeven,
  'version-7-5': VersionSevenFive,
  'mue-8': MueEight,
};

type ExhibitProps = { id: ExhibitId; turn: number };

export function Exhibit({ id, turn }: ExhibitProps) {
  const now = useNow();

  const Era = ERAS[id];
  const photo = photoOf(id, turn);

  return (
    <div className={cn('@container absolute inset-0', photo ? 'bg-black' : 'bg-white')}>
      {photo && (
        <Image
          key={photo.src}
          src={photo.src}
          alt=""
          fill
          sizes="(min-width: 64rem) 60rem, 100vw"
          className="animate-image-in object-cover"
        />
      )}

      <div className="absolute inset-0 text-[1cqw] text-white @max-[40rem]:text-[1.35cqw]">
        <Era key={id === 'blobbit' ? turn : id} turn={turn} now={now} photo={photo} />
      </div>
    </div>
  );
}
