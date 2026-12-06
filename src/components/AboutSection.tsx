import {
  BIO_FOCUS_POINTS,
  BIO_SUMMARY,
  EXPERIENCES,
  SKILL_GROUPS,
  WORK_PRINCIPLES,
} from '@/data/about';
import { RichText } from '@/components/ui/RichText';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-section-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin">
        <div className="mb-6 sm:mb-gutter-xl">
          <SectionHeading title="About & Capabilities" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
          {/* Left Column: Brief Bio + How I Work */}
          <div className="lg:col-span-6 flex flex-col gap-8 lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">
                Profile Summary
              </h3>
              <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-prose text-pretty">
                <RichText segments={BIO_SUMMARY} />
              </p>
              <ul className="flex flex-col gap-2 font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-prose">
                {BIO_FOCUS_POINTS.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>
                      <RichText segments={point} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">
                How I Work
              </h3>
              <ol className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-gutter-md">
                {WORK_PRINCIPLES.map((principle) => (
                  <li
                    key={principle.number}
                    className="bg-surface-card border border-outline rounded-md p-5 sm:p-gutter-lg flex gap-gutter-md items-start"
                  >
                    <span className="font-headline text-headline-sm text-primary tabular-nums shrink-0">
                      {principle.number}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h4 className="font-title text-title-md text-on-surface">
                        {principle.title}
                      </h4>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {principle.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Experience & Leadership + Core Skills & Tools */}
          <div className="lg:col-span-6 flex flex-col gap-8 lg:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">
                Experience &amp; Leadership
              </h3>
              <div className="flex flex-col gap-4 sm:gap-gutter-md">
                {EXPERIENCES.map((item) => (
                  <article
                    key={item.role}
                    className="bg-surface-card border border-outline rounded-md p-5 sm:p-gutter-lg flex flex-col gap-2.5"
                  >
                    <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-gutter-sm">
                      <h4 className="font-title text-title-md text-on-surface-card">
                        {item.role}
                      </h4>
                      <span className="font-label text-label-md text-on-surface-muted shrink-0">
                        {item.period}
                      </span>
                    </header>
                    <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                      {item.highlights.map((bullet, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">
                Core Skills &amp; Tools
              </h3>
              <div className="bg-surface-card border border-outline rounded-md p-5 sm:p-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-lg">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="flex flex-col gap-gutter-sm">
                    <h4 className="font-label text-label-sm uppercase text-primary">
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {group.skills.map((skill) => (
                        <Tag key={skill}>{skill}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
