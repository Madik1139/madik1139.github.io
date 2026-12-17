import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FolderGit2, Layers3, X } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ProjectCaseStudy, ProjectItem } from '../../data/cvData';
import { setScrollLocked } from '../../state/scrollStore';

interface ProjectModalProps {
  readonly project: ProjectItem | null;
  readonly onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CASE_STUDY_SECTIONS: readonly {
  readonly key: keyof ProjectCaseStudy;
  readonly heading: string;
  readonly accentClass: string;
}[] = [
  { key: 'challenge', heading: '01 // CHALLENGE', accentClass: 'text-accent-primary' },
  {
    key: 'architecture',
    heading: '02 // ARCHITECTURE & SOLUTION',
    accentClass: 'text-accent-secondary',
  },
  { key: 'result', heading: '03 // RESULT', accentClass: 'text-status-live' },
];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const [thumbnailMissing, setThumbnailMissing] = useState<boolean>(() =>
    project ? !hasPublicAsset(project.thumbnailUrl) : false
  );

  onCloseRef.current = onClose;

  useEffect(() => {
    setThumbnailMissing(project ? !hasPublicAsset(project.thumbnailUrl) : false);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setScrollLocked(true);

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey) {
        if (document.activeElement === first || document.activeElement === dialogRef.current) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      setScrollLocked(false);
      previouslyFocused?.focus();
    };
  }, [project]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/90 p-4 sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-summary"
        data-lenis-prevent
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-blueprint-active bg-surface shadow-2xl"
      >
        {/* Top Accent Line */}
        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: project.accentColor }}
          aria-hidden="true"
        />

        {/* Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-blueprint-border bg-canvas/75 px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em]">
              <span className="text-accent-primary">{project.code}</span>
              <span aria-hidden="true" className="text-blueprint-border">/</span>
              <span className="tabular-nums-strict text-ink-secondary">{project.year}</span>
              <span aria-hidden="true" className="text-blueprint-border">/</span>
              <span className="text-accent-secondary">{project.role.toUpperCase()}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl font-bold leading-snug text-ink-primary sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-blueprint-border bg-surface text-ink-secondary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div
          data-lenis-prevent
          onWheel={(event) => event.stopPropagation()}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6"
        >
          {/* 16:10 Preview */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-blueprint-border bg-canvas">
            {!thumbnailMissing ? (
              <img
                src={project.thumbnailUrl}
                alt={project.thumbnailAlt}
                onError={() => setThumbnailMissing(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="blueprint-grid-minor relative flex h-full w-full flex-col items-center justify-center bg-canvas/95 p-6 text-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-accent-secondary/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-accent-secondary/60"
                />
                <Layers3
                  className="h-10 w-10 text-accent-secondary/75"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="mt-3 font-mono text-xs tracking-[0.14em] text-ink-primary">
                  {project.code} // PREVIEW_FALLBACK
                </span>
                <span className="mt-1 font-mono text-[11px] text-ink-secondary">
                  [TODO: Add {project.thumbnailUrl}]
                </span>
              </div>
            )}
          </div>

          <p
            id="project-modal-summary"
            className="mt-5 text-sm leading-[1.65] text-ink-secondary sm:text-base"
          >
            {project.shortDescription}
          </p>

          {/* Tech Stack Badges */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-blueprint-border bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-ink-primary"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Structured Case Study: Challenge -> Architecture -> Result */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-blueprint-border pt-6">
            {CASE_STUDY_SECTIONS.map((section) => (
              <section
                key={section.key}
                className="rounded border border-blueprint-border bg-canvas/60 p-4 sm:p-5"
              >
                <h4 className={`font-mono text-xs font-medium tracking-[0.14em] ${section.accentClass}`}>
                  {section.heading}
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-ink-primary/90 sm:text-[0.95rem]">
                  {project.caseStudy[section.key]}
                </p>
              </section>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-blueprint-border bg-canvas/75 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-4 font-mono text-xs font-semibold tracking-[0.08em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>LIVE DEMO</span>
              </a>
            ) : null}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded border border-blueprint-border bg-surface px-4 font-mono text-xs font-medium tracking-[0.08em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
              >
                <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>SOURCE CODE</span>
              </a>
            ) : null}
          </div>

          <span className="font-mono text-[10px] tracking-[0.14em] text-ink-secondary">
            ESC TO CLOSE
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
