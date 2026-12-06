import { useEffect, useRef } from 'react';
import type { Project } from '@/types/portfolio';
import { MaterialIcon } from '@/components/ui/Icons';
import { ProjectImageCarousel } from '@/components/ui/ProjectImageCarousel';
import { Tag } from '@/components/ui/Tag';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const modalTools = project?.caseStudy.tools ?? project?.tools ?? [];
  const hasLinks = (project?.links.length ?? 0) > 0;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="modal-title"
      aria-describedby="modal-meta modal-body"
      className="bg-surface-card text-on-surface-card border border-outline rounded-lg p-0 max-w-2xl w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] shadow-xl m-auto"
    >
      {project && (
        <div className="p-5 sm:p-gutter-lg md:p-gutter-xl flex flex-col gap-5 sm:gap-gutter-lg max-h-[90dvh] sm:max-h-[85vh] overflow-y-auto">
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <p
                id="modal-meta"
                className="font-label text-label-sm uppercase text-primary"
              >
                {project.roleLabel} • {project.period}
              </p>
              <h2
                id="modal-title"
                className="font-headline text-headline-sm sm:text-headline-md text-on-surface-card text-balance"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline text-on-surface hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 transition-colors duration-state-change"
            >
              <MaterialIcon name="close" className="text-title-md" />
            </button>
          </header>

          <div id="modal-body" className="flex flex-col gap-gutter-md">
            {project.images.length > 0 && (
              <ProjectImageCarousel
                images={project.images}
                projectTitle={project.title}
              />
            )}

            <div className="bg-surface-callout border border-outline rounded p-4 sm:p-gutter-md flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-sm uppercase text-primary">
                Problem
              </h3>
              <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant text-pretty">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="bg-surface-callout border border-outline rounded p-4 sm:p-gutter-md flex flex-col gap-2">
              <h3 className="font-label text-label-sm uppercase text-primary">
                What I Did
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm sm:text-body-md text-on-surface-variant">
                {project.caseStudy.actions.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-callout border border-outline rounded p-4 sm:p-gutter-md flex flex-col gap-2">
              <h3 className="font-label text-label-sm uppercase text-primary">
                Key Results
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm sm:text-body-md text-on-surface-variant tabular-nums">
                {project.caseStudy.results.map((result, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-sm uppercase text-on-surface-muted">
                Tools &amp; Methods
              </h3>
              <div className="flex flex-wrap gap-gutter-sm">
                {modalTools.map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </div>
            </div>
          </div>

          <footer
            className={`pt-gutter-md border-t border-outline flex flex-col-reverse sm:flex-row sm:items-center gap-3 sm:gap-gutter-md ${
              hasLinks ? 'sm:justify-between' : 'sm:justify-end'
            }`}
          >
            {hasLinks && (
              <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1.5">
                {project.links.map((link) => {
                  const external = isExternalHref(link.href);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                      <span>{link.label}</span>
                      {external && (
                        <MaterialIcon name="open_in_new" className="text-[14px]" />
                      )}
                    </a>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center px-gutter-md py-2 rounded border border-outline text-on-surface font-label text-label-lg hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              Close
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
