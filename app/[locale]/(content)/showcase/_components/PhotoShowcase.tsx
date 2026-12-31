'use client';

import { useState, useEffect, useCallback } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { Camera, MapPin, X, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

import { Skeleton } from '@/app/components/ui/Skeleton';
import { useI18n } from '@/app/lib/i18n/client';

type PhotoData = {
  category: string;
  file: string;
  photographer: string;
  location?: string;
  camera?: string;
};

export function PhotoShowcase() {
  const { t } = useI18n();
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [photographers, setPhotographers] = useState<string[]>([]);

  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('all');

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function fetchData() {
      try {
        const [categoriesRes, photographersRes] = await Promise.all([
          fetch('https://api.muetab.com/images/categories', { signal }),
          fetch('https://api.muetab.com/images/photographers', { signal }),
        ]);

        if (!categoriesRes.ok || !photographersRes.ok) {
          throw new Error('Failed to fetch data from API');
        }

        setCategories(await categoriesRes.json());
        setPhotographers(await photographersRes.json());

        const results = await Promise.allSettled(
          Array.from({ length: 24 }, async (): Promise<PhotoData> => {
            const res = await fetch('https://api.muetab.com/images/random', { signal });
            if (!res.ok) throw new Error('Failed to fetch photo');
            return res.json();
          }),
        );

        if (signal.aborted) return;
        const unique = new Map<string, PhotoData>();
        for (const result of results) {
          if (result.status === 'fulfilled' && result.value?.file) {
            unique.set(result.value.file, result.value);
          }
        }

        if (!unique.size) throw new Error('No photos available');
        setPhotos([...unique.values()]);
      } catch (err) {
        if (signal.aborted) return;
        console.error('Error fetching photos:', err);
        setFailed(true);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, []);

  const filteredPhotos =
    selectedCategory === 'all'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const currentPhoto = filteredPhotos[lightboxIndex];

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxIndex, filteredPhotos.length, nextImage, prevImage]);

  if (loading) {
    return (
      <div className="space-y-10" aria-busy="true" aria-label={t('showcase.photos.loading')}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-24 rounded-full" />
            ))}
          </div>
          <Skeleton className="h-3.5 w-48" />
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[4/3] w-full rounded-sm" />
              <div className="mt-2.5 flex justify-between gap-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3.5 w-16" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-destructive" />
          <p className="mt-4 text-sm text-muted-foreground">{t('showcase.photos.failed')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t('showcase.photos.filter')}
        >
          {['all', ...categories.slice(0, 8)].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`h-8 cursor-pointer rounded-full border px-3.5 text-sm font-medium capitalize transition-colors ${
                selectedCategory === category
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-foreground/75 hover:border-foreground/50 hover:text-foreground'
              }`}
            >
              {category === 'all' ? t('showcase.photos.all') : category}
            </button>
          ))}
        </div>

        <p className="plate-caption tabular">
          {t('showcase.photos.photographers', { count: photographers.length })} ·{' '}
          {t('showcase.photos.categories', { count: categories.length })}
        </p>
      </div>

      {filteredPhotos.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPhotos.map((photo, index) => (
            <figure key={photo.file}>
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={t(photo.location ? 'showcase.photos.open_at' : 'showcase.photos.open', {
                  photographer: photo.photographer,
                  location: photo.location ?? '',
                })}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-sm bg-muted"
              >
                <FadeImage
                  src={photo.file}
                  alt={
                    photo.location || t('showcase.photos.by', { photographer: photo.photographer })
                  }
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </button>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="truncate text-sm font-semibold">{photo.photographer}</span>
                <span className="plate-caption truncate capitalize">
                  {photo.location ?? photo.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="border-y border-border py-16 text-center">
          <Camera className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <p className="mt-4 text-sm text-muted-foreground">{t('showcase.photos.none')}</p>
        </div>
      )}

      {lightboxOpen && currentPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-2 sm:p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={t('showcase.photos.lightbox')}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label={t('showcase.photos.close')}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {filteredPhotos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-2 sm:left-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={t('showcase.photos.previous')}
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-2 sm:right-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={t('showcase.photos.next')}
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </>
          )}

          <div className="relative max-h-[90vh] max-w-[90vw] w-full h-full flex items-center justify-center">
            <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
              <FadeImage
                src={currentPhoto.file}
                alt={
                  currentPhoto.location ||
                  t('showcase.photos.by', { photographer: currentPhoto.photographer })
                }
                className="object-contain"
                fill
                sizes="90vw"
              />
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[90vw] rounded-lg bg-black/80 px-4 py-3 text-white">
            <div className="flex items-start gap-3">
              <Camera className="mt-0.5 h-5 w-5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{currentPhoto.photographer}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm opacity-90">
                  {currentPhoto.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {currentPhoto.location}
                    </span>
                  )}

                  <span className="text-xs opacity-75">{currentPhoto.category}</span>
                  {currentPhoto.camera && (
                    <span className="text-xs opacity-75">{currentPhoto.camera}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {filteredPhotos.length > 1 && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1.5 rounded-full">
              {lightboxIndex + 1} / {filteredPhotos.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
