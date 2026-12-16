import { useEffect, useState } from 'react';
import type { ChapterId, ChapterMeta } from '../../data/cvData';
import {
  scrollState,
  scrollToTarget,
  subscribeActiveChapter,
} from '../../state/scrollStore';

interface SectionJumpRailProps {
  readonly chapters: readonly ChapterMeta[];
}

export function SectionJumpRail({ chapters }: SectionJumpRailProps) {
  const [activeIndex, setActiveIndex] = useState<number>(scrollState.activeChapter);

  useEffect(() => {
    setActiveIndex(scrollState.activeChapter);
    return subscribeActiveChapter((nextIndex) => {
      setActiveIndex(nextIndex);
    });
  }, []);

  const handleJump = (chapterId: ChapterId) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    scrollToTarget(`#${chapterId}`, {
      immediate: prefersReducedMotion,
      offset: 0,
    });
  };

  return (
    <nav
      aria-label="Section jump rail"
      className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 lg:flex xl:right-5"
    >
      <ol className="flex flex-col gap-1.5 rounded-lg border border-blueprint-border bg-canvas/85 p-1.5 backdrop-blur-md">
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;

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
