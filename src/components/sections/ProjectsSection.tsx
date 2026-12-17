import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ChapterMeta, ProjectItem } from '../../data/cvData';
import {
  DEFAULT_PROJECT_ACCENT,
  setActiveProjectAccent,
} from '../../state/scrollStore';
import { ProjectModal } from '../interactive/ProjectModal';
import { ChapterHeader } from './ChapterHeader';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  readonly chapter: ChapterMeta;
  readonly projects: readonly ProjectItem[];
}

export function ProjectsSection({ chapter, projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lastIndexRef = useRef(0);

  const handleCloseModal = useCallback(() => setSelectedProject(null), []);

  const handleActivateProject = useCallback(
    (project: ProjectItem) => {
      const nextIndex = projects.findIndex((item) => item.id === project.id);
      if (nextIndex !== -1 && nextIndex !== lastIndexRef.current) {
        lastIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
      setActiveProjectAccent(project.accentColor);
    },
    [projects]
  );

  const usePinnedHorizontal = projects.length >= 4;

  useEffect(() => {
    const firstProject = projects[0];
    if (firstProject) {
      setActiveProjectAccent(firstProject.accentColor);
    }

    if (!usePinnedHorizontal) {
      return () => {
        setActiveProjectAccent(DEFAULT_PROJECT_ACCENT);
      };
    }

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const getTravelDistance = (): number =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        gsap.to(track, {
          x: () => -getTravelDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(getTravelDistance(), 360)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }

              const nextIndex = Math.min(
                projects.length - 1,
                Math.floor(self.progress * projects.length)
              );

              if (nextIndex !== lastIndexRef.current) {
                lastIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
                const activeItem = projects[nextIndex];
                if (activeItem) {
                  setActiveProjectAccent(activeItem.accentColor);
                }
              }
            },
          },
        });
      }, section);

      return () => {
        ctx.revert();
      };
    });

    return () => {
      mm.revert();
      setActiveProjectAccent(DEFAULT_PROJECT_ACCENT);
    };
  }, [projects, usePinnedHorizontal]);

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      aria-labelledby="projects-heading"
      className={`relative py-24 sm:py-32 ${
        usePinnedHorizontal
          ? 'lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-24 lg:pb-8 motion-safe:lg:h-screen'
          : ''
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ChapterHeader chapter={chapter} headingId="projects-heading" />

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-ink-secondary">
              {activeProject ? (
                <span className="inline-flex items-center gap-2 rounded border border-blueprint-border bg-canvas/75 px-2.5 py-1 text-[11px]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeProject.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="text-ink-primary">{activeProject.code}</span>
                </span>
              ) : null}

              <span>
                TOTAL_BUILDS:{' '}
                <span className="tabular-nums-strict text-accent-primary">
                  {String(projects.length).padStart(2, '0')}
                </span>
              </span>
            </div>

            {/* Desktop horizontal scroll progress rail (only when >= 4 projects engage pinned track) */}
            {usePinnedHorizontal ? (
              <div
                aria-hidden="true"
                className="hidden h-1 w-48 overflow-hidden rounded-full bg-surface motion-safe:lg:block"
              >
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-accent-primary"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            ) : null}
          </div>
        </div>

        {/* Viewport clips horizontal track when pinned (>= 4 projects); <= 3 projects use instant-scan grid */}
        <div
          ref={viewportRef}
          className={`mt-10 ${usePinnedHorizontal ? 'overflow-hidden lg:mt-6' : ''}`}
        >
          <div
            ref={trackRef}
            className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${
              usePinnedHorizontal
                ? 'motion-safe:lg:flex motion-safe:lg:w-max motion-safe:lg:flex-nowrap motion-safe:lg:gap-6 motion-safe:lg:will-change-transform'
                : ''
            }`}
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                isActive={index === activeIndex}
                isHorizontalTrack={usePinnedHorizontal}
                onActivate={handleActivateProject}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </section>
  );
}
