'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import { shownPhoto } from '@/app/lib/image-size';
import { useI18n } from '@/app/lib/i18n/client';

export type CreatorLightboxImage = {
  src: string;
  alt: string;
};

type CreatorImageLightboxProps = {
  open: boolean;
  images: CreatorLightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function CreatorImageLightbox({
  open,
  images,
  index,
  onIndexChange,
  onClose,
}: CreatorImageLightboxProps) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    openTimer.current = setTimeout(() => setVisible(true), 16);
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
    };
  }, [open]);

  useEffect(
    () => () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const close = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    setVisible(false);
    closeTimer.current = setTimeout(onClose, 250);
  }, [onClose]);

  const next = useCallback(() => {
    if (images.length > 1) onIndexChange((index + 1) % images.length);
  }, [images.length, index, onIndexChange]);

  const previous = useCallback(() => {
    if (images.length > 1) onIndexChange((index - 1 + images.length) % images.length);
  }, [images.length, index, onIndexChange]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') previous();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, close, next, previous]);

  if (!open) return null;

  const image = images[index];
  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('market.lightbox.title')}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 transition-opacity duration-250 sm:p-4 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={close}
    >
      <button
        type="button"
        onClick={close}
        className="absolute top-2 right-2 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white sm:top-4 sm:right-4"
        aria-label={t('market.lightbox.close')}
      >
        <X className="size-5 sm:size-6" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previous();
            }}
            className="absolute left-2 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white sm:left-4"
            aria-label={t('market.lightbox.previous')}
          >
            <ChevronLeft className="size-5 sm:size-6" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            className="absolute right-2 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white sm:right-4"
            aria-label={t('market.lightbox.next')}
          >
            <ChevronRight className="size-5 sm:size-6" />
          </button>
        </>
      )}

      <div
        className={`relative flex max-h-[90vh] max-w-[90vw] items-center justify-center transition-all duration-250 ${
          visible ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img
          src={shownPhoto(image.src)}
          alt={image.alt}
          className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="absolute right-2 bottom-2 rounded-full bg-black/50 px-2 py-1 text-xs text-white tabular sm:right-4 sm:bottom-4 sm:px-3 sm:text-sm">
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  );
}
