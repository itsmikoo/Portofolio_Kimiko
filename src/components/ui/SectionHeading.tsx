interface SectionHeadingProps {
  title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
        {title}
      </h2>
      <div className="stationery-double-line w-24" aria-hidden="true" />
    </div>
  );
}

export function SectionDivider() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-page-margin" aria-hidden="true">
      <div className="stationery-double-line" />
    </div>
  );
}
