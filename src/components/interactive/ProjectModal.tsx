import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import type { ProjectCaseStudy, ProjectItem, UIStrings } from '../../data/cvData';
import { setScrollLocked } from '../../state/scrollStore';
import { ProjectGallery } from './ProjectGallery';

interface ProjectModalProps {
  readonly project: ProjectItem | null;
  readonly ui: UIStrings['projects'];
  readonly onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, ui, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  onCloseRef.current = onClose;

  const slides = useMemo(() => {
    if (!project) return [];
    if (project.gallery.length > 0) return project.gallery;
    return [
      {
        url: project.thumbnailUrl,
        alt: project.thumbnailAlt,
        caption: project.shortDescription,
        tag: 'VIEW 01',
      },
    ];
  }, [project]);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [project?.id]);

  const handlePrevSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleNextSlide = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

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

      if (slides.length > 1) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
          return;
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          setActiveSlideIndex((prev) => (prev + 1) % slides.length);
          return;
        }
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
  }, [project, slides.length]);

  if (!project || typeof document === 'undefined') return null;

  const caseStudySections: readonly {
    readonly key: keyof ProjectCaseStudy;
    readonly heading: string;
    readonly accentClass: string;
  }[] = [
    { key: 'challenge', heading: ui.modal.challengeHeading, accentClass: 'text-accent-secondary' },
    {
      key: 'architecture',
      heading: ui.modal.architectureHeading,
      accentClass: 'text-accent-primary',
    },
    { key: 'result', heading: ui.modal.resultHeading, accentClass: 'text-status-live' },
  ];

  const ownershipBadgeClass =
    project.ownership === 'personal'
      ? 'border-status-live/45 bg-status-live/10 text-status-live'
      : 'border-blueprint-border bg-surface text-ink-secondary';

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
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.12em]">
              <span className="text-accent-primary">{project.code}</span>
              <span aria-hidden="true" className="text-blueprint-border">/</span>
              <span className="tabular-nums-strict text-ink-secondary">{project.year}</span>
              <span aria-hidden="true" className="text-blueprint-border">/</span>
              <span className="text-ink-primary">{project.role.toUpperCase()}</span>
              <span className={`rounded border px-2 py-0.5 text-[10px] ${ownershipBadgeClass}`}>
                {ui.ownershipLabels[project.ownership]}
              </span>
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
            aria-label={ui.modal.closeAria}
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
          {/* Multi-Screenshot 16:10 Gallery */}
          <ProjectGallery
            projectCode={project.code}
            slides={slides}
            activeIndex={activeSlideIndex}
            onSelectIndex={setActiveSlideIndex}
            onPrev={handlePrevSlide}
            onNext={handleNextSlide}
            previewPendingLabel={ui.previewPendingLabel}
            modalLabels={ui.modal}
          />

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
            {caseStudySections.map((section) => (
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
                <span>{ui.modal.liveDemoLabel}</span>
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
                <span>{ui.modal.sourceCodeLabel}</span>
              </a>
            ) : null}
          </div>

          <span className="font-mono text-[10px] tracking-[0.14em] text-ink-secondary">
            {ui.modal.escToCloseLabel}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
