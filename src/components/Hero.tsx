import { HERO_CONTENT } from '@/data/site';
import { RibbonAccent } from '@/components/ui/Icons';
import { RichText } from '@/components/ui/RichText';

export function Hero() {
  return (
    <section className="stationery-pinstripe border-b border-outline py-10 sm:py-16 lg:py-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-page-margin">
        <div className="bg-surface-card border border-outline rounded-lg px-5 py-8 sm:px-8 sm:py-10 md:px-14 md:py-14 flex flex-col items-center text-center gap-5 sm:gap-gutter-lg shadow-sm">
          <RibbonAccent />

          <p className="inline-flex items-center justify-center px-3.5 sm:px-gutter-md py-1.5 rounded-md sm:rounded-full bg-surface-accent border border-outline font-label text-label-sm sm:text-label-md text-on-surface-accent leading-snug">
            {HERO_CONTENT.roleTag}
          </p>

          <h1 className="font-display text-display-lg-mobile sm:text-[40px] sm:leading-[48px] md:text-display-lg text-on-surface max-w-3xl text-balance">
            {HERO_CONTENT.headline}
          </h1>

          <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-prose text-pretty">
            <RichText segments={HERO_CONTENT.intro} />
          </p>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-gutter-md pt-gutter-xs">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              {HERO_CONTENT.primaryCta.label}
            </a>
            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-surface-card text-primary border border-primary font-label text-label-lg hover:bg-surface-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Highlights Strip */}
        <div className="mt-5 sm:mt-gutter-lg bg-surface-card border border-outline rounded-md grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline">
          {HERO_CONTENT.highlights.map((item) => (
            <div
              key={item.title}
              className="p-4 sm:p-5 md:p-gutter-lg flex flex-col gap-gutter-xs text-center md:text-left"
            >
              <span
                className={`font-title text-title-md text-on-surface ${
                  item.tabularNums ? 'tabular-nums' : ''
                }`.trim()}
              >
                {item.title}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
