import { useEffect, useRef, useState } from 'react';
import type { ProjectImage } from '@/types/portfolio';
import { MaterialIcon } from '@/components/ui/Icons';
import { PdfCanvas } from '@/components/ui/PdfCanvas';

interface ImageLightboxProps {
  images: ProjectImage[];
  projectTitle: string;
  initialIndex: number;
  open: boolean;
  onClose: () => void;
}

function isPdf(src: string): boolean {
  return src.toLowerCase().endsWith('.pdf');
}

export function ImageLightbox({
  images,
  projectTitle,
  initialIndex,
  open,
  onClose,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  const total = images.length;
  const hasMultiple = total > 1;
  const safeIndex = total > 0 ? Math.min(currentIndex, total - 1) : 0;
  const currentImage = total > 0 ? images[safeIndex] : undefined;
  const currentIsPdf = currentImage ? isPdf(currentImage.src) : false;

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setZoomed(false);
  }, [initialIndex, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        setZoomed(false);
        setCurrentIndex((prev) => (prev - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        setZoomed(false);
        setCurrentIndex((prev) => (prev + 1) % total);
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        setZoomed(true);
      } else if (event.key === '-') {
        event.preventDefault();
        setZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, hasMultiple, total]);

  const goToPrevious = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        event.stopPropagation();
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-label={`Detailed viewer for ${projectTitle}`}
      className="bg-surface-card text-on-surface border border-outline rounded-lg p-0 max-w-6xl w-[calc(100%-1rem)] sm:w-[calc(100%-2.5rem)] shadow-2xl m-auto"
    >
      {open && currentImage && (
        <div className="flex flex-col max-h-[92dvh]">
          {/* Top Bar */}
          <header className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-outline bg-surface-card">
            <div className="min-w-0 flex flex-col">
              <span className="font-title text-body-md sm:text-title-md text-on-surface truncate">
                {projectTitle}
              </span>
              <span className="font-label text-label-sm text-on-surface-muted truncate">
                {currentImage.caption ?? currentImage.alt ?? `Preview ${safeIndex + 1}`}
                {hasMultiple ? ` • ${safeIndex + 1} / ${total}` : ''}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {currentIsPdf && (
                <a
                  href={encodeURI(currentImage.src)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface-callout hover:border-primary hover:bg-surface-accent font-label text-label-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                >
                  <MaterialIcon name="open_in_new" className="text-body-md" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-pressed={zoomed}
                aria-label={zoomed ? 'Reset zoom' : 'Zoom in for details'}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline bg-surface-callout hover:border-primary hover:bg-surface-accent font-label text-label-sm text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              >
                <MaterialIcon
                  name={zoomed ? 'zoom_out' : 'zoom_in'}
                  className="text-body-md text-primary"
                />
                <span className="hidden sm:inline">
                  {zoomed ? 'Fit' : 'Zoom'}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline text-on-surface hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
              >
                <MaterialIcon name="close" className="text-title-md" />
              </button>
            </div>
          </header>

          {/* Media Stage */}
          <div
            className="relative flex-1 min-h-[260px] bg-surface-callout overflow-auto flex items-center justify-center p-3 sm:p-5"
            onTouchStart={(event) => {
              if (!hasMultiple || zoomed) return;
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (!hasMultiple || zoomed || touchStartX.current === null) return;
              const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
              const deltaX = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(deltaX) > 40) {
                if (deltaX > 0) goToPrevious();
                else goToNext();
              }
            }}
          >
            {currentIsPdf ? (
              <PdfCanvas
                key={currentImage.src}
                src={currentImage.src}
                alt={currentImage.alt ?? `${projectTitle} PDF preview`}
                renderScale={2}
                onClick={() => setZoomed((prev) => !prev)}
                className={
                  zoomed
                    ? 'max-w-none w-[160%] sm:w-[140%] h-auto rounded shadow-sm cursor-zoom-out transition-all duration-surface-enter'
                    : 'max-w-full max-h-[70dvh] w-auto h-auto object-contain rounded shadow-sm cursor-zoom-in transition-all duration-surface-enter'
                }
              />
            ) : (
              <img
                key={currentImage.src}
                src={encodeURI(currentImage.src)}
                alt={currentImage.alt ?? `${projectTitle} detail view`}
                onClick={() => setZoomed((prev) => !prev)}
                className={
                  zoomed
                    ? 'max-w-none w-[165%] sm:w-[150%] h-auto rounded shadow-sm cursor-zoom-out transition-all duration-surface-enter'
                    : 'max-w-full max-h-[70dvh] w-auto h-auto object-contain rounded shadow-sm cursor-zoom-in transition-all duration-surface-enter'
                }
              />
            )}

            {hasMultiple && !zoomed && (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous slide"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-card/95 backdrop-blur-sm border border-outline text-on-surface shadow-md hover:border-primary hover:bg-surface-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                >
                  <MaterialIcon name="chevron_left" className="text-headline-md" />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-card/95 backdrop-blur-sm border border-outline text-on-surface shadow-md hover:border-primary hover:bg-surface-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
                >
                  <MaterialIcon name="chevron_right" className="text-headline-md" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Hint & Dots Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-5 border-t border-outline bg-surface-card">
            <span className="font-label text-label-sm text-on-surface-muted">
              Click preview to {zoomed ? 'fit screen' : 'zoom in'}
              {hasMultiple ? ' • Use arrows to switch slides' : ''}
            </span>

            {hasMultiple && (
              <div className="flex items-center gap-1.5">
                {images.map((image, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setCurrentIndex(index);
                      }}
                      aria-label={`View slide ${index + 1} of ${total}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={
                        isActive
                          ? 'h-2.5 w-6 rounded-full bg-primary transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                          : 'h-2.5 w-2.5 rounded-full bg-outline hover:bg-outline-strong transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                      }
                    />
                  );
                })}
              </div>
            )}
          </footer>
        </div>
      )}
    </dialog>
  );
}
