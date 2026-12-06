import type { RichTextSegment } from '@/types/portfolio';

interface RichTextProps {
  segments: readonly RichTextSegment[];
  boldClassName?: string;
}

export function RichText({
  segments,
  boldClassName = 'font-semibold text-on-surface',
}: RichTextProps) {
  return (
    <>
      {segments.map((segment, index) =>
        segment.bold ? (
          <strong key={index} className={boldClassName}>
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
