import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Download, Printer } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type {
  ChapterId,
  ChapterMeta,
  Language,
  ProfileData,
  UIStrings,
} from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import {
  scrollState,
  scrollToTarget,
  subscribeActiveChapter,
} from '../../state/scrollStore';

interface TopBarProps {
  readonly profile: ProfileData;
  readonly chapters: readonly ChapterMeta[];
  readonly language: Language;
  readonly onChangeLanguage: (next: Language) => void;
  readonly ui: UIStrings['topBar'];
}

const AVAILABILITY_DOT_COLOR: Record<ProfileData['availability']['state'], string> = {
  open: 'bg-status-live',
  selective: 'bg-accent-secondary',
  unavailable: 'bg-ink-secondary',
};

const LANGUAGES: readonly Language[] = ['en', 'id'];

export function TopBar({
  profile,
  chapters,
  language,
  onChangeLanguage,
  ui,
}: TopBarProps) {
  const dotClass = AVAILABILITY_DOT_COLOR[profile.availability.state];
  const hasResumePdf = hasPublicAsset(profile.resumePdf.url);
  const [activeIndex, setActiveIndex] = useState<number>(scrollState.activeChapter);
  const [mobileNavCollapsed, setMobileNavCollapsed] = useState<boolean>(false);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const mobileLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lastScrollYRef = useRef<number>(0);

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
      const currentY = window.scrollY;
      if (bar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.max(0, Math.min(1, currentY / maxScroll)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      // Smart collapse for mobile chapter strip: hide on downward scroll, reveal on upward scroll
      const deltaY = currentY - lastScrollYRef.current;
      if (currentY <= 48) {
        setMobileNavCollapsed(false);
        lastScrollYRef.current = currentY;
      } else if (deltaY > 10 && currentY > 72) {
        setMobileNavCollapsed(true);
        lastScrollYRef.current = currentY;
      } else if (deltaY < -8) {
        setMobileNavCollapsed(false);
        lastScrollYRef.current = currentY;
      }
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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-10">
        {/* Left: Monogram + Identity */}
        <a
          href="#hero"
          onClick={(event) => handleAnchorClick(event, 'hero')}
          className="group inline-flex min-w-0 shrink items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
        >
          <span className="flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded border border-blueprint-active bg-surface px-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-accent-primary transition-colors duration-200 ease-mechanical group-hover:bg-surface-elevated sm:px-3 sm:text-xs">
            {profile.monogram}
          </span>
          <span className="hidden max-w-[260px] truncate font-mono text-xs tracking-[0.1em] text-ink-secondary lg:inline xl:max-w-none">
            {profile.role.toUpperCase()}
          </span>
        </a>

        {/* Right: Availability indicator + [ EN | ID ] toggle + PDF / Print CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="hidden h-10 items-center gap-2 whitespace-nowrap rounded border border-blueprint-border bg-surface/70 px-3 md:inline-flex">
            <span className={`h-2 w-2 rounded-full ${dotClass}`} aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ink-primary">
              {profile.availability.label}
            </span>
          </div>

          {/* Bilingual EN | ID Toggle */}
          <div
            role="group"
            aria-label={ui.languageGroupAria}
            className="inline-flex h-10 shrink-0 items-center rounded border border-blueprint-border bg-surface/85 p-0.5 font-mono text-[11px] tracking-[0.08em]"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onChangeLanguage(lang)}
                  className={`inline-flex h-full min-w-[34px] items-center justify-center rounded-sm px-2 transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                    isSelected
                      ? 'bg-accent-primary font-semibold text-canvas'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          {hasResumePdf ? (
            <a
              href={profile.resumePdf.url}
              download={profile.resumePdf.fileName}
              aria-label={profile.resumePdf.buttonLabel}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-3 font-mono text-xs font-semibold tracking-[0.08em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:px-3.5"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span className="sm:hidden">{ui.pdfCompactLabel}</span>
              <span className="hidden sm:inline">{profile.resumePdf.buttonLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              title={ui.pdfPrintTitle}
              aria-label={profile.resumePdf.printFallbackLabel}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-3 font-mono text-xs font-semibold tracking-[0.08em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:px-3.5"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span className="sm:hidden">{ui.pdfCompactLabel}</span>
              <span className="hidden sm:inline">{profile.resumePdf.printFallbackLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact horizontal chapter strip for mobile / tablet (< lg), smart-collapsing on downward scroll */}
      <div
        onFocus={() => setMobileNavCollapsed(false)}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-mechanical lg:hidden ${
          mobileNavCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            ref={mobileNavRef}
            aria-label={ui.mobileNavAria}
            className="scrollbar-none flex items-center gap-1 overflow-x-auto border-t border-blueprint-border/60 px-4 py-0.5"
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
                  <span
                    className={`mr-1 ${isActive ? 'text-accent-primary' : 'text-accent-primary/75'}`}
                  >
                    {chapter.code}
                  </span>
                  {chapter.navLabel}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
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
