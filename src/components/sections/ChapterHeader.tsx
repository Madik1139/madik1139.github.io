import type { ChapterMeta } from '../../data/cvData';

interface ChapterHeaderProps {
  readonly chapter: ChapterMeta;
  readonly align?: 'left' | 'center';
  readonly headingId?: string;
}

export function ChapterHeader({
  chapter,
  align = 'left',
  headingId,
}: ChapterHeaderProps) {
  const alignmentClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-3 ${alignmentClass}`}>
      <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.16em] text-accent-secondary">
        <span className="text-accent-primary">{chapter.code} //</span>
        <span>{chapter.blueprintSubtitle}</span>
      </div>
      <h2
        id={headingId}
        className="text-[1.75rem] font-bold leading-[1.15] tracking-tight text-ink-primary sm:text-[2.5rem]"
      >
        {chapter.chapterTitle}
      </h2>
    </div>
  );
}
