import { useEffect, useRef, useState } from 'react';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

/** In-memory cache of rendered PDF first-page object URLs keyed by `${src}@${renderScale}` */
const renderedPdfCache = new Map<string, string>();
const inflightRenders = new Map<string, Promise<string>>();

function getPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then((pdfjsLib) => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      return pdfjsLib;
    });
  }
  return pdfjsPromise;
}

async function renderPdfToImageUrl(
  src: string,
  renderScale: number,
): Promise<string> {
  const cacheKey = `${src}@${renderScale}`;
  const cached = renderedPdfCache.get(cacheKey);
  if (cached) return cached;

  const existingPromise = inflightRenders.get(cacheKey);
  if (existingPromise) return existingPromise;

  const renderPromise = (async () => {
    const pdfjsLib = await getPdfJs();
    const loadingTask = pdfjsLib.getDocument({ url: encodeURI(src) });
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale: renderScale * dpr });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize 2D canvas context');
    }

    await page.render({
      canvasContext: context,
      viewport,
      canvas,
    }).promise;

    const imageUrl = await new Promise<string>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Failed to encode PDF preview'));
          return;
        }
        resolve(URL.createObjectURL(blob));
      }, 'image/png');
    });

    renderedPdfCache.set(cacheKey, imageUrl);
    return imageUrl;
  })();

  inflightRenders.set(cacheKey, renderPromise);

  try {
    return await renderPromise;
  } finally {
    inflightRenders.delete(cacheKey);
  }
}

export function preloadPdfPreview(src: string, renderScale = 1.25): void {
  if (!src.toLowerCase().endsWith('.pdf')) return;
  void renderPdfToImageUrl(src, renderScale).catch(() => {});
}

interface PdfCanvasProps {
  src: string;
  alt: string;
  /** Target render scale; higher values produce sharper detail in lightbox */
  renderScale?: number;
  className?: string;
  onError?: () => void;
  onClick?: () => void;
}

export function PdfCanvas({
  src,
  alt,
  renderScale = 1.5,
  className = '',
  onError,
  onClick,
}: PdfCanvasProps) {
  const cacheKey = `${src}@${renderScale}`;
  const [imageUrl, setImageUrl] = useState<string | null>(
    () => renderedPdfCache.get(cacheKey) ?? null,
  );
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    const cached = renderedPdfCache.get(cacheKey);
    if (cached) {
      setImageUrl(cached);
      return;
    }

    let cancelled = false;
    setImageUrl(null);

    renderPdfToImageUrl(src, renderScale)
      .then((url) => {
        if (!cancelled) {
          setImageUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          onErrorRef.current?.();
        }
      });

    return () => {
      cancelled = true;
    };
  }, [src, renderScale, cacheKey]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {!imageUrl ? (
        <span className="absolute inset-0 flex items-center justify-center font-label text-label-sm text-on-surface-muted bg-surface-callout">
          Loading preview...
        </span>
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          onClick={onClick}
          className={className}
        />
      )}
    </div>
  );
}
