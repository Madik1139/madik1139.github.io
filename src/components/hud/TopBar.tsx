import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Download } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ChapterId, ChapterMeta, ProfileData } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import {
  scrollState,
  scrollToTarget,
  subscribeActiveChapter,
} from '../../state/scrollStore';

interface TopBarProps {
  readonly profile: ProfileData;
  readonly chapters: readonly ChapterMeta[];
}

const AVAILABILITY_DOT_COLOR: Record<ProfileData['availability']['state'], string> = {
  open: 'bg-status-live',
  selective: 'bg-accent-primary',
  unavailable: 'bg-ink-secondary',
};

export function TopBar({ profile, chapters }: TopBarProps) {
  const dotClass = AVAILABILITY_DOT_COLOR[profile.availability.state];
  const hasResumePdf = hasPublicAsset(profile.resumePdf.url);
  const [activeIndex, setActiveIndex] = useState<number>(scrollState.activeChapter);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const mobileLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveIndex(scrollState.activeChapter);
    return subscribeActiveChapter((nextIndex) => {
      setActiveIndex(nextIndex);
    });
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgressBar = () => {
      rafId = null;
      const bar = progressBarRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgressBar);
      }
    };

    updateProgressBar();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const nav = mobileNavRef.current;
    const activeLink = mobileLinkRefs.current[activeIndex];
    if (!nav || !activeLink || nav.scrollWidth <= nav.clientWidth) return;

    const targetLeft =
      activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: getPrefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [activeIndex]);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, chapterId: ChapterId) => {
    event.preventDefault();
    scrollToTarget(`#${chapterId}`, { immediate: getPrefersReducedMotion() });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-blueprint-border bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        {/* Left: Monogram + Identity */}
        <a
          href="#hero"
          onClick={(event) => handleAnchorClick(event, 'hero')}
          className="group inline-flex min-w-0 shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
        >
          <span className="flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded border border-blueprint-active bg-surface px-3 font-mono text-xs font-semibold tracking-[0.12em] text-accent-primary transition-colors duration-200 ease-mechanical group-hover:bg-surface-elevated">
            {profile.monogram}
          </span>
          <span className="hidden truncate font-mono text-xs tracking-[0.12em] text-ink-secondary sm:inline">
            {profile.role.toUpperCase()}
          </span>
        </a>

        {/* Right: Availability indicator + Download PDF CTA (desktop chapter jumps live in SectionJumpRail) */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div className="hidden h-10 items-center gap-2 whitespace-nowrap rounded border border-blueprint-border bg-surface/70 px-3 md:inline-flex">
            <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ink-primary">
              {profile.availability.label}
            </span>
          </div>

          {hasResumePdf ? (
            <a
              href={profile.resumePdf.url}
              download={profile.resumePdf.fileName}
              className="inline-flex h-10 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-3.5 font-mono text-xs font-semibold tracking-[0.08em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{profile.resumePdf.buttonLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add public/assets/cv-resume.pdf to enable PDF download"
              className="inline-flex h-10 cursor-not-allowed items-center gap-2 rounded border border-blueprint-border bg-surface/80 px-3.5 font-mono text-xs font-semibold tracking-[0.08em] text-ink-secondary opacity-70"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{profile.resumePdf.buttonLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact horizontal chapter strip for mobile / tablet (< lg) */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile chapters"
        className="scrollbar-none flex items-center gap-1 overflow-x-auto border-t border-blueprint-border/60 px-4 py-0.5 lg:hidden"
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex;
          return (
            <a
              key={chapter.id}
              ref={(el) => {
                mobileLinkRefs.current[index] = el;
              }}
              href={`#${chapter.id}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={(event) => handleAnchorClick(event, chapter.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center rounded border px-2.5 py-2 font-mono text-[11px] tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                isActive
                  ? 'border-blueprint-active bg-surface text-accent-primary'
                  : 'border-transparent text-ink-secondary hover:bg-surface hover:text-ink-primary'
              }`}
            >
              <span className="mr-1 text-accent-secondary">{chapter.code}</span>
              {chapter.navLabel}
            </a>
          );
        })}
      </nav>
      {/* Zero-rerender 1px scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-accent-primary/90"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </header>
  );
}
