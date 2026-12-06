import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProjectImage } from '@/types/portfolio';
import { MaterialIcon } from '@/components/ui/Icons';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import { PdfCanvas, preloadPdfPreview } from '@/components/ui/PdfCanvas';

interface ProjectImageCarouselProps {
  images: ProjectImage[];
  projectTitle: string;
  placeholderLabel?: string;
}

function isPdf(src: string): boolean {
  return src.toLowerCase().endsWith('.pdf');
}

export function ProjectImageCarousel({
  images,
  projectTitle,
  placeholderLabel = '[Project Visual Placeholder]',
}: ProjectImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    images.forEach((img) => {
      if (isPdf(img.src)) {
        preloadPdfPreview(img.src, 1.25);
      }
    });
  }, [images]);

  const total = images.length;
  const hasMultiple = total > 1;
  const safeIndex = total > 0 ? Math.min(currentIndex, total - 1) : 0;
  const currentImage = total > 0 ? images[safeIndex] : undefined;
  const isImageBroken = currentImage ? Boolean(failedSrcs[currentImage.src]) : true;
  const currentIsPdf = currentImage ? isPdf(currentImage.src) : false;

  const markBroken = useCallback((src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <>
      <div className="bg-surface-card border border-outline rounded p-gutter-sm flex flex-col gap-gutter-sm">
        <div
          className="group relative aspect-video bg-surface-callout rounded-sm overflow-hidden flex items-center justify-center select-none"
          onTouchStart={(event) => {
            if (!hasMultiple) return;
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (!hasMultiple || touchStartX.current === null) return;
            const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
            const deltaX = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(deltaX) > 40) {
              if (deltaX > 0) goToPrevious();
              else goToNext();
            }
          }}
        >
          {currentImage && !isImageBroken ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View larger preview for ${projectTitle}`}
              className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
            >
              {currentIsPdf ? (
                <PdfCanvas
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={currentImage.alt ?? `${projectTitle} preview ${safeIndex + 1}`}
                  renderScale={1.25}
                  onError={() => markBroken(currentImage.src)}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                />
              ) : (
                <img
                  key={currentImage.src}
                  src={encodeURI(currentImage.src)}
                  alt={currentImage.alt ?? `${projectTitle} screenshot ${safeIndex + 1}`}
                  loading="lazy"
                  onError={() => markBroken(currentImage.src)}
                  className="w-full h-full object-contain transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.02]"
                />
              )}

              {/* Subtle Expand Affordance Badge */}
              <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card/90 backdrop-blur-sm border border-outline text-on-surface font-label text-label-sm shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-state-change">
                <MaterialIcon name="zoom_in" className="text-[15px] text-primary" />
                <span className="hidden sm:inline">View</span>
              </span>
            </button>
          ) : (
            <div className="w-full h-full bg-surface-accent flex items-center justify-center px-3 text-center">
              <span className="font-label text-label-md text-on-surface-variant">
                {placeholderLabel}
              </span>
            </div>
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goToPrevious();
                }}
                aria-label={`Previous preview for ${projectTitle}`}
                className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card/90 backdrop-blur-sm border border-outline text-on-surface shadow-sm hover:border-primary hover:bg-surface-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              >
                <MaterialIcon name="chevron_left" className="text-headline-sm" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goToNext();
                }}
                aria-label={`Next preview for ${projectTitle}`}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card/90 backdrop-blur-sm border border-outline text-on-surface shadow-sm hover:border-primary hover:bg-surface-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              >
                <MaterialIcon name="chevron_right" className="text-headline-sm" />
              </button>

              <span
                aria-live="polite"
                className="pointer-events-none absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-on-surface/75 text-on-primary font-label text-label-sm tabular-nums"
              >
                {safeIndex + 1} / {total}
              </span>
            </>
          )}
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-center gap-1.5 pb-0.5">
            {images.map((image, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`View slide ${index + 1} of ${total}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={
                    isActive
                      ? 'h-2 w-5 rounded-full bg-primary transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                      : 'h-2 w-2 rounded-full bg-outline hover:bg-outline-strong transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                  }
                />
              );
            })}
          </div>
        )}
      </div>

      {currentImage && !isImageBroken && (
        <ImageLightbox
          images={images}
          projectTitle={projectTitle}
          initialIndex={safeIndex}
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
