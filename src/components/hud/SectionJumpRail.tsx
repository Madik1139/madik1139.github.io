import { useEffect, useState } from 'react';
import type { ChapterId, ChapterMeta } from '../../data/cvData';

interface SectionJumpRailProps {
  readonly chapters: readonly ChapterMeta[];
}

export function SectionJumpRail({ chapters }: SectionJumpRailProps) {
  const [activeId, setActiveId] = useState<ChapterId>(chapters[0]?.id ?? 'hero');

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const visibilityMap = new Map<ChapterId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as ChapterId;
          visibilityMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: ChapterId | null = null;
        let bestRatio = 0;

        for (const chapter of chapters) {
          const ratio = visibilityMap.get(chapter.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = chapter.id;
          }
        }

        if (bestId !== null) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [chapters]);

  const handleJump = (chapterId: ChapterId) => {
    const target = document.getElementById(chapterId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    setActiveId(chapterId);
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav
      aria-label="Section jump rail"
      className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 lg:flex xl:right-5"
    >
      <ol className="flex flex-col gap-1.5 rounded-lg border border-blueprint-border bg-canvas/85 p-1.5 backdrop-blur-md">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeId;

          return (
            <li key={chapter.id} className="relative">
              <button
                type="button"
                onClick={() => handleJump(chapter.id)}
                aria-current={isActive ? 'location' : undefined}
                aria-label={`Jump to chapter ${chapter.code}: ${chapter.navLabel}`}
                className={`group relative flex items-center gap-2 rounded px-2 py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                  isActive
                    ? 'bg-surface text-accent-primary'
                    : 'text-ink-secondary hover:bg-surface/70 hover:text-ink-primary'
                }`}
              >
                {/* Floating label revealed on hover/focus */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded border border-blueprint-border bg-canvas/95 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-ink-primary opacity-0 transition-opacity duration-200 ease-mechanical group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {chapter.navLabel.toUpperCase()}
                </span>

                <span className="tabular-nums-strict">{chapter.code}</span>

                <span
                  aria-hidden="true"
                  className={`h-3.5 w-0.5 rounded-full transition-colors duration-200 ease-mechanical ${
                    isActive
                      ? 'bg-accent-primary'
                      : 'bg-blueprint-border group-hover:bg-accent-secondary'
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
