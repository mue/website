'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState, useEffect, useCallback, useRef } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { LayoutGrid, Layers, X, ChevronLeft, ChevronRight, Camera, MapPin } from 'lucide-react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/app/components/ui/Carousel';

import { Tooltip, TooltipProvider } from '@/app/components/ui/Tooltip';
import { useEmbed } from '@/app/lib/embed-context';
import { shownPhoto } from '@/app/lib/image-size';

import { Pagination } from './explorer/Pagination';
import { useI18n } from '@/app/lib/i18n/client';

type Photo = {
  url?: Record<string, string>;
  photographer?: string;
  location?: string;
};

type PhotoGalleryProps = {
  photos: Photo[];
  itemName: string;
  showCount: boolean;
};

const PAGE_SIZE = 12;

export function PhotoGallery({ photos, itemName, showCount }: PhotoGalleryProps) {
  const { isEmbed, sendMessage } = useEmbed();
  const { say } = useWords();
  const { t } = useI18n();
  const top = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const first = (page - 1) * PAGE_SIZE;

  const goToPage = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ block: 'start' });
  };

  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('grid');

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    if (isEmbed) {
      const photo = photos[index];
      const photoUrl = photo?.url?.default ?? Object.values(photo?.url ?? {})[0];

      sendMessage('marketplace:lightbox', {
        action: 'open',
        index,
        photo: {
          url: photoUrl,
          photographer: photo?.photographer,
          location: photo?.location,
          alt: photo?.location ?? photo?.photographer ?? itemName,
        },
        photos: photos.map((p) => ({
          url: p.url?.default ?? Object.values(p.url ?? {})[0],
          photographer: p.photographer,
          location: p.location,
          alt: p.location ?? p.photographer ?? itemName,
        })),
        totalCount: photos.length,
      });

      return;
    }

    if (closeTimer.current) clearTimeout(closeTimer.current);

    setLightboxIndex(index);
    setLightboxOpen(true);

    openTimer.current = setTimeout(() => setLightboxVisible(true), 16);
  };

  const closeLightbox = () => {
    if (openTimer.current) clearTimeout(openTimer.current);

    setLightboxVisible(false);
    closeTimer.current = setTimeout(() => setLightboxOpen(false), 250);
  };

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && photos.length > 1) {
      nextImage();
    }

    if (isRightSwipe && photos.length > 1) {
      prevImage();
    }
  };

  const currentPhoto = photos[lightboxIndex];
  const currentPhotoUrl = currentPhoto?.url?.default ?? Object.values(currentPhoto?.url ?? {})[0];

  useEffect(() => {
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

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
  }, [lightboxOpen, lightboxIndex, photos.length, nextImage, prevImage]);

  return (
    <div ref={top} className="scroll-mt-24 embed:scroll-mt-4">
      <div className="mb-6 flex embed:mb-4 embed:pb-3 items-center justify-between gap-4 border-b border-border pb-4">
        <h2 className="text-2xl font-bold embed:text-[17px] text-foreground">
          {say('discover.item.details.photos')}
        </h2>
        <div className="flex items-center gap-3">
          {showCount && (
            <span className="plate-caption tabular">
              {say('discover.counts.photos', { count: photos.length })}
            </span>
          )}

          <TooltipProvider delayDuration={300}>
            <div
              role="group"
              aria-label={say('discover.item.photo_view')}
              className="flex rounded-lg bg-muted p-0.5"
            >
              {(
                [
                  ['grid', LayoutGrid, say('discover.item.grid_view')],
                  ['carousel', Layers, say('discover.item.carousel_view')],
                ] as const
              ).map(([mode, Icon, label]) => (
                <Tooltip key={mode} content={label}>
                  <button
                    type="button"
                    onClick={() => setViewMode(mode)}
                    aria-pressed={viewMode === mode}
                    aria-label={label}
                    className={`grid h-8 w-8 place-items-center rounded-md transition-colors ${
                      viewMode === mode
                        ? 'bg-background text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.2)]'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {viewMode === 'carousel' ? (
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent className="ml-0">
            {photos.map((photo, index) => {
              const photoUrl = photo.url?.default ?? Object.values(photo.url ?? {})[0];
              if (!photoUrl) return null;

              return (
                <CarouselItem key={`${photoUrl}-${index}`} className="pl-0">
                  <div className="space-y-4">
                    <button
                      onClick={() => openLightbox(index)}
                      className="relative mx-auto h-64 w-full max-w-4xl cursor-zoom-in overflow-hidden rounded-xl bg-muted transition hover:opacity-90 md:h-96"
                    >
                      <FadeImage
                        src={shownPhoto(photoUrl)}
                        alt={photo.location ?? photo.photographer ?? itemName}
                        className="object-cover"
                        fill
                        unoptimized
                      />
                    </button>

                    {(photo.photographer || photo.location) && (
                      <div className="text-center space-y-1">
                        {photo.photographer && (
                          <p className="text-sm font-medium text-foreground flex items-center justify-center gap-1.5">
                            <Camera className="h-3.5 w-3.5" /> {photo.photographer}
                          </p>
                        )}
                        {photo.location && (
                          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" /> {photo.location}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          {photos.length > 1 && (
            <>
              <CarouselPrevious className="left-2 bg-background/80 border-border/60 hover:bg-background" />
              <CarouselNext className="right-2 bg-background/80 border-border/60 hover:bg-background" />
            </>
          )}
        </Carousel>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {photos.slice(first, first + PAGE_SIZE).map((photo, onPage) => {
            const index = first + onPage;
            const photoUrl = photo.url?.default ?? Object.values(photo.url ?? {})[0];
            if (!photoUrl) return null;

            return (
              <button
                key={`${photoUrl}-${index}`}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl bg-muted"
              >
                <FadeImage
                  src={shownPhoto(photoUrl)}
                  alt={photo.location ?? photo.photographer ?? itemName}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  fill
                  unoptimized
                />

                {(photo.photographer || photo.location) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/0 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="absolute bottom-0 left-0 right-0 space-y-1 p-3 text-left text-white">
                      {photo.photographer && (
                        <p className="flex gap-1.5 text-xs leading-snug font-medium">
                          <Camera className="mt-px h-3 w-3 flex-shrink-0" />
                          <span className="line-clamp-2 break-words">{photo.photographer}</span>
                        </p>
                      )}

                      {photo.location && (
                        <p className="flex gap-1.5 text-xs leading-snug">
                          <MapPin className="mt-px h-3 w-3 flex-shrink-0" />
                          <span className="line-clamp-3 break-words">{photo.location}</span>
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {viewMode === 'grid' && photos.length > PAGE_SIZE && (
        <div className="mt-6">
          <Pagination
            page={page}
            totalPages={Math.ceil(photos.length / PAGE_SIZE)}
            onChange={goToPage}
          />
        </div>
      )}

      {!isEmbed && lightboxOpen && currentPhotoUrl && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 sm:p-4 transition-opacity duration-250 ${lightboxVisible ? 'opacity-100' : 'opacity-0'}`}
          onClick={closeLightbox}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={t('market.lightbox.title')}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 cursor-pointer rounded-full bg-black/50 p-2 text-white transition-all hover:bg-black/70 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label={t('market.lightbox.close')}
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-2 sm:left-4 z-10 cursor-pointer rounded-full bg-black/50 p-2 text-white transition-all hover:bg-black/70 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={t('market.lightbox.previous')}
              >
                <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-2 sm:right-4 z-10 cursor-pointer rounded-full bg-black/50 p-2 text-white transition-all hover:bg-black/70 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={t('market.lightbox.next')}
              >
                <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </>
          )}

          <div
            className={`relative max-h-[90vh] max-w-[90vw] w-full h-full flex items-center justify-center transition-all duration-250 ${lightboxVisible ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'}`}
          >
            <FadeImage
              src={shownPhoto(currentPhotoUrl)}
              alt={currentPhoto?.location ?? currentPhoto?.photographer ?? itemName}
              className="h-auto max-h-full w-auto max-w-full object-contain"
              width={0}
              height={0}
              sizes="90vw"
              unoptimized
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {(currentPhoto?.photographer || currentPhoto?.location) && (
            <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 max-w-[90vw] rounded-lg bg-black/70 px-3 py-2 sm:px-4 text-white text-center">
              {currentPhoto.photographer && (
                <p className="text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5">
                  <Camera className="h-3.5 w-3.5 flex-shrink-0" /> {currentPhoto.photographer}
                </p>
              )}

              {currentPhoto.location && (
                <p className="text-xs sm:text-sm flex items-center justify-center gap-1.5 text-balance">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" /> {currentPhoto.location}
                </p>
              )}
            </div>
          )}

          {photos.length > 1 && (
            <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 text-white text-xs sm:text-sm bg-black/50 px-2 sm:px-3 py-1 rounded-full">
              {lightboxIndex + 1} / {photos.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
