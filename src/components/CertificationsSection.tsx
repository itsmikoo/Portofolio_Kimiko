import { useCallback, useEffect, useRef, useState } from 'react';
import { CERTIFICATES } from '@/data/certificates';
import { MaterialIcon } from '@/components/ui/Icons';
import { ProjectImageCarousel } from '@/components/ui/ProjectImageCarousel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';

export function CertificationsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    );
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.85;
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="certifications" className="py-12 sm:py-16 lg:py-section-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-gutter-xl">
          <div className="flex flex-col gap-2">
            <SectionHeading title="Certifications" />
            <p className="font-body text-body-sm text-on-surface-muted max-w-lg">
              Verified credentials in SQL, Project Management, Data Analytics, AI, and IoT — click any preview to zoom.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2 self-start sm:self-end shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={!canScrollLeft}
              aria-label="Scroll certifications left"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface-card text-on-surface hover:border-primary hover:bg-surface-accent hover:text-primary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <MaterialIcon name="chevron_left" className="text-headline-sm" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={!canScrollRight}
              aria-label="Scroll certifications right"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface-card text-on-surface hover:border-primary hover:bg-surface-accent hover:text-primary disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <MaterialIcon name="chevron_right" className="text-headline-sm" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="shrink-0 snap-start w-[88%] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)] bg-surface-card border border-outline rounded-md p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-state-change ease-state-change"
            >
              <div className="flex flex-col gap-3.5">
                <ProjectImageCarousel
                  images={cert.images}
                  projectTitle={cert.title}
                  placeholderLabel="[Certificate Preview]"
                />

                <header className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                    <span className="font-label text-label-sm uppercase text-primary">
                      {cert.issuer}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                      {cert.issued}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-on-surface-card text-balance">
                    {cert.title}
                  </h3>
                  {cert.subtitle && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {cert.subtitle}
                    </p>
                  )}
                  {cert.credentialId && (
                    <p className="font-label text-label-sm text-on-surface-muted tabular-nums">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                </header>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-outline">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    <span>Verify</span>
                    <MaterialIcon name="open_in_new" className="text-[14px]" />
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
