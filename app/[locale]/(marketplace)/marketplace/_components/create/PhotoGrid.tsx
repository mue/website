'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ImageOff, Plus, Trash2 } from 'lucide-react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Textarea } from '@/app/components/ui/Textarea';
import { shownPhoto } from '@/app/lib/image-size';
import { cn } from '@/app/lib/utils';

import { Field, IssueText, Section, useCreator, useFieldEvents } from './Field';
import { CreatorImageLightbox } from './CreatorImageLightbox';
import { REVEAL_EVENT, uid } from './pack';
import type { Photo } from './types';
import { useI18n } from '@/app/lib/i18n/client';

type PhotoGridProps = {
  photos: Photo[];
  onChange: (photos: Photo[]) => void;
};

function parseUrls(text: string) {
  return text
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter((s) => /^https?:\/\//i.test(s));
}

function PhotoCell({
  photo,
  index,
  selected,
  onSelect,
  onOpen,
}: {
  photo: Photo;
  index: number;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: photo.id,
  });
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const issues = useCreator().issuesUnder(`photos.${index}`);
  const hasError = issues.some((i) => i.level === 'error');
  const url = photo.url.trim();
  const broken = failedUrl === url;

  const label = t(photo.location ? 'create.photos.label_at' : 'create.photos.label', {
    number: index + 1,
    location: photo.location,
  });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn('relative', isDragging && 'z-10')}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        onClick={() => {
          onSelect();
          onOpen();
        }}
        title={t('create.photos.open')}
        aria-pressed={selected}
        aria-label={hasError ? t('create.photos.attention', { label }) : label}
        className={cn(
          'group relative block aspect-[16/10] w-full touch-none overflow-hidden rounded-lg bg-muted ring-1 ring-border transition-[box-shadow,transform] duration-200 ease-out-expo',
          'hover:ring-foreground/30',
          selected && 'ring-2 ring-ring hover:ring-ring',
          isDragging && 'scale-[1.04] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)]',
        )}
      >
        {url && !broken ? (
          // oxlint-disable-next-line nextjs/no-img-element
          <img
            src={shownPhoto(url)}
            alt=""
            loading="lazy"
            draggable={false}
            onError={() => setFailedUrl(url)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="grid h-full w-full place-items-center text-muted-foreground">
            <ImageOff className="size-4" aria-hidden />
          </span>
        )}
        <span
          className={cn(
            'tabular absolute top-1.5 left-1.5 grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] leading-none font-semibold',
            hasError ? 'bg-destructive text-white' : 'bg-black/60 text-white',
          )}
        >
          {index + 1}
        </span>
      </button>
    </li>
  );
}

function PhotoInspector({
  photo,
  index,
  count,
  onUpdate,
  onMove,
  onRemove,
}: {
  photo: Photo;
  index: number;
  count: number;
  onUpdate: (patch: Partial<Photo>) => void;
  onMove: (to: number) => void;
  onRemove: () => void;
}) {
  const { t } = useI18n();
  const url = useFieldEvents(`photos.${index}.url`);
  const photographer = useFieldEvents(`photos.${index}.photographer`);
  const location = useFieldEvents(`photos.${index}.location`);

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-card p-4 ring-1 ring-border">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">
          <span className="tabular">
            {t('create.photos.heading', { number: index + 1, total: count })}
          </span>
        </h3>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={() => onMove(index - 1)}
            disabled={index === 0}
            aria-label={t('create.photos.earlier')}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={() => onMove(index + 1)}
            disabled={index === count - 1}
            aria-label={t('create.photos.later')}
          >
            <ArrowRight />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 />
            {t('create.photos.remove')}
          </Button>
        </div>
      </div>

      <Field
        path={`photos.${index}.url`}
        label={t('create.photos.url')}
        hint={t('create.photos.url_hint')}
      >
        <Input
          {...url}
          type="url"
          value={photo.url}
          onChange={(e) => onUpdate({ url: e.target.value })}
          placeholder="https://"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field path={`photos.${index}.photographer`} label={t('create.photos.photographer')}>
          <Input
            {...photographer}
            value={photo.photographer}
            onChange={(e) => onUpdate({ photographer: e.target.value })}
            autoComplete="off"
          />
        </Field>
        <Field path={`photos.${index}.location`} label={t('create.photos.location')}>
          <Input
            {...location}
            value={photo.location}
            onChange={(e) => onUpdate({ location: e.target.value })}
            placeholder={t('create.photos.location_example')}
            autoComplete="off"
          />
        </Field>
      </div>
    </div>
  );
}

export function PhotoGrid({ photos, onChange }: PhotoGridProps) {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<string | null>(photos[0]?.id ?? null);

  const [pasting, setPasting] = useState(photos.length === 0);
  const [pasted, setPasted] = useState('');

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages = photos
    .filter((photo) => photo.url.trim())
    .map((photo) => ({
      src: photo.url.trim(),
      alt: photo.location.trim() || photo.photographer.trim() || t('create.photos.alt'),
    }));

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  useEffect(() => {
    const reveal = (e: Event) => {
      const match = /^photos\.(\d+)/.exec((e as CustomEvent<string>).detail);
      if (match && photos[Number(match[1])]) setSelectedId(photos[Number(match[1])].id);
    };

    window.addEventListener(REVEAL_EVENT, reveal);
    return () => window.removeEventListener(REVEAL_EVENT, reveal);
  }, [photos]);

  const selectedIndex = photos.findIndex((p) => p.id === selectedId);
  const selected = selectedIndex >= 0 ? photos[selectedIndex] : null;
  const pastedUrls = parseUrls(pasted);

  const addPasted = () => {
    const added = pastedUrls.map((url) => ({ id: uid(), url, photographer: '', location: '' }));
    if (!added.length) return;

    onChange([...photos, ...added]);
    setSelectedId(added[0].id);
    setPasted('');
    setPasting(false);
  };

  const addOne = () => {
    const photo = { id: uid(), url: '', photographer: '', location: '' };
    onChange([...photos, photo]);
    setSelectedId(photo.id);
    setPasting(false);
    requestAnimationFrame(() =>
      document.getElementById(`pack-photos-${photos.length}-url`)?.focus(),
    );
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = photos.findIndex((p) => p.id === active.id);
    const to = photos.findIndex((p) => p.id === over.id);

    onChange(arrayMove(photos, from, to));
  };

  return (
    <Section
      title={
        photos.length
          ? t('create.photos.title_counted', { count: photos.length })
          : t('create.photos.title')
      }
      aside={
        photos.length > 0 && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPasting((p) => !p)}>
              {t(pasting ? 'create.photos.cancel' : 'create.photos.paste')}
            </Button>
            <Button variant="outline" size="sm" onClick={addOne}>
              <Plus />
              {t('create.photos.add')}
            </Button>
          </div>
        )
      }
    >
      <IssueText path="photos" />

      {pasting && (
        <div className="flex flex-col gap-3">
          <label htmlFor="paste-photo-urls" className="text-sm text-muted-foreground">
            {t(photos.length === 0 ? 'create.photos.paste_first' : 'create.photos.paste_more')}
          </label>
          <Textarea
            id="paste-photo-urls"
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            rows={photos.length === 0 ? 6 : 4}
            placeholder={
              'https://images.example.com/coast-1.jpg\nhttps://images.example.com/coast-2.jpg'
            }
            className="font-mono text-[13px] md:text-[13px]"
            spellCheck={false}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={addPasted} disabled={!pastedUrls.length}>
              {pastedUrls.length > 1
                ? t('create.photos.add_many', { count: pastedUrls.length })
                : t('create.photos.add')}
            </Button>
            {photos.length === 0 && (
              <Button size="sm" variant="ghost" onClick={addOne}>
                {t('create.photos.one_at_a_time')}
              </Button>
            )}
          </div>
        </div>
      )}

      {photos.length > 0 && (
        <>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
            <SortableContext items={photos.map((p) => p.id)} strategy={rectSortingStrategy}>
              <ul
                aria-label={t('create.photos.list')}
                className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-5"
              >
                {photos.map((photo, i) => (
                  <PhotoCell
                    key={photo.id}
                    photo={photo}
                    index={i}
                    selected={photo.id === selectedId}
                    onSelect={() => setSelectedId(photo.id)}
                    onOpen={() => {
                      const index = photos
                        .filter((item) => item.url.trim())
                        .findIndex((item) => item.id === photo.id);
                      if (index >= 0) {
                        setLightboxIndex(index);
                        setLightboxOpen(true);
                      }
                    }}
                  />
                ))}
              </ul>
            </SortableContext>
          </DndContext>

          {selected ? (
            <PhotoInspector
              key={selected.id}
              photo={selected}
              index={selectedIndex}
              count={photos.length}
              onUpdate={(patch) =>
                onChange(photos.map((p) => (p.id === selected.id ? { ...p, ...patch } : p)))
              }
              onMove={(to) => onChange(arrayMove(photos, selectedIndex, to))}
              onRemove={() => {
                const next = photos.filter((p) => p.id !== selected.id);
                onChange(next);
                setSelectedId(next[Math.min(selectedIndex, next.length - 1)]?.id ?? null);
                if (!next.length) setPasting(true);
              }}
            />
          ) : (
            <p className="text-sm text-muted-foreground">{t('create.photos.pick')}</p>
          )}
        </>
      )}
      <CreatorImageLightbox
        open={lightboxOpen}
        images={lightboxImages}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </Section>
  );
}
