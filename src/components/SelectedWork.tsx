import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '@/data/projects';
import type { Project, ProjectFilter } from '@/types/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/ProjectCard';
import { CaseStudyModal } from '@/components/CaseStudyModal';

export function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="py-12 sm:py-16 lg:py-section-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-gutter-lg mb-6 sm:mb-gutter-xl">
          <SectionHeading title="Selected Work" />

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={
                    isActive
                      ? 'min-h-[40px] px-3.5 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md border border-primary bg-primary text-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
                      : 'min-h-[40px] px-3.5 sm:px-gutter-md py-2 rounded-full font-label text-label-sm sm:text-label-md border border-outline bg-surface-card text-on-surface-variant hover:bg-surface-accent hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-gutter-lg items-stretch">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
