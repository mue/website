'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Image from 'next/image';

import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type BlogContentLightboxProps = {
  contentHtml: string;
};

export function BlogContentLightbox({ contentHtml }: BlogContentLightboxProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxVisible, setLightboxVisible] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('');

  const [allImages, setAllImages] = useState<HTMLImageElement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const images = document.querySelectorAll('.docs-prose img, .blog-prose img');
    const imageElements = Array.from(images) as HTMLImageElement[];
    setAllImages(imageElements);

    imageElements.forEach((img, index) => {
      img.style.cursor = 'zoom-in';
      img.onclick = () => {
        setLightboxSrc(img.src);
        setLightboxAlt(img.alt || '');
        setCurrentIndex(index);

        if (closeTimer.current) clearTimeout(closeTimer.current);
        setLightboxOpen(true);
        openTimer.current = setTimeout(() => setLightboxVisible(true), 16);
      };
    });

    return () => {
      imageElements.forEach((img) => {
        img.onclick = null;
      });
    };
  }, [contentHtml]);

  const closeLightbox = () => {
    if (openTimer.current) clearTimeout(openTimer.current);

    setLightboxVisible(false);
    closeTimer.current = setTimeout(() => setLightboxOpen(false), 250);
  };

  const nextImage = useCallback(() => {
    if (allImages.length === 0) return;

    const newIndex = (currentIndex + 1) % allImages.length;
    setCurrentIndex(newIndex);

    setLightboxSrc(allImages[newIndex].src);
    setLightboxAlt(allImages[newIndex].alt || '');
  }, [allImages, currentIndex]);

  const prevImage = useCallback(() => {
    if (allImages.length === 0) return;

    const newIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    setCurrentIndex(newIndex);

    setLightboxSrc(allImages[newIndex].src);
    setLightboxAlt(allImages[newIndex].alt || '');
  }, [allImages, currentIndex]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') nextImage();
      else if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, currentIndex, allImages, nextImage, prevImage]);

  if (!lightboxOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 sm:p-4 transition-opacity duration-250 ${
        lightboxVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={closeLightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        onClick={closeLightbox}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Close lightbox"
      >
        <X className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      {allImages.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-2 sm:left-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-2 sm:right-4 z-10 rounded-full bg-black/50 p-2 text-white transition hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </>
      )}

      <div
        className={`relative flex max-h-[90vh] max-w-[90vw] items-center justify-center transition-all duration-250 ${
          lightboxVisible ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* full-size original, read from the rendered article's <img> */}
        <Image
          src={lightboxSrc}
          alt={lightboxAlt}
          width={0}
          height={0}
          unoptimized
          className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
        />
      </div>

      {allImages.length > 1 && (
        <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 text-white text-xs sm:text-sm bg-black/50 px-2 sm:px-3 py-1 rounded-full">
          {currentIndex + 1} / {allImages.length}
        </div>
      )}
    </div>
  );
}
