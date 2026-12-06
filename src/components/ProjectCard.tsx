import type { Project } from '@/types/portfolio';
import { MaterialIcon } from '@/components/ui/Icons';
import { ProjectImageCarousel } from '@/components/ui/ProjectImageCarousel';
import { RichText } from '@/components/ui/RichText';
import { Tag } from '@/components/ui/Tag';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://');
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const hasLinks = project.links.length > 0;

  return (
    <article className="bg-surface-card border border-outline rounded-md p-5 sm:p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors duration-state-change ease-state-change">
      <div className="flex flex-col gap-gutter-md">
        <header className="flex flex-col gap-gutter-xs">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">
              {project.roleLabel}
            </span>
            <span className="font-label text-label-md text-on-surface-muted">
              {project.period}
            </span>
          </div>
          <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface-card text-balance">
            {project.title}
          </h3>
        </header>

        {/* Polaroid Visual Frame / Interactive Carousel */}
        <ProjectImageCarousel
          images={project.images}
          projectTitle={project.title}
        />

        <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant text-pretty">
          {project.summary}
        </p>

        {/* Key Contributions & Impact Callout */}
        <div className="bg-surface-callout border border-outline rounded p-3.5 sm:p-gutter-md">
          <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-callout tabular-nums">
            {project.highlights.map((bullet, index) => (
              <li key={index} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                />
                <span>
                  <RichText segments={bullet} boldClassName="font-semibold" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tool Tags */}
        <div className="flex flex-wrap gap-gutter-sm">
          {project.tools.map((tool) => (
            <Tag key={tool}>{tool}</Tag>
          ))}
        </div>
      </div>

      <footer
        className={`flex flex-col items-stretch sm:flex-row sm:items-center gap-3 pt-gutter-md border-t border-outline ${
          hasLinks ? 'sm:justify-between' : 'sm:justify-end'
        }`}
      >
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1.5 min-w-0">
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
          onClick={() => onOpenCaseStudy(project)}
          className="w-full sm:w-auto shrink-0 min-h-[40px] inline-flex items-center justify-center gap-gutter-xs px-3.5 py-2 rounded border border-outline bg-surface-callout hover:border-primary hover:bg-surface-accent font-label text-label-md text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Case Study
        </button>
      </footer>
    </article>
  );
}
