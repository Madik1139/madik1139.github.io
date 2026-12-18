import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type {
  ChapterMeta,
  ProjectCategory,
  ProjectItem,
  UIStrings,
} from '../../data/cvData';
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
  readonly ui: UIStrings['projects'];
}

function findProjectFromUrl(projects: readonly ProjectItem[]): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const query = new URLSearchParams(window.location.search).get('project')?.trim();
  if (!query) return null;
  const normalized = query.toLowerCase();
  return (
    projects.find(
      (item) =>
        item.id.toLowerCase() === normalized || item.code.toLowerCase() === normalized
    ) ?? null
  );
}

function updateProjectUrlParam(projectId: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    if (projectId) {
      url.searchParams.set('project', projectId);
    } else {
      url.searchParams.delete('project');
    }
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(null, '', nextUrl);
  } catch {
    // Ignore history errors in restricted environments
  }
}

export function ProjectsSection({ chapter, projects, ui }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    () => findProjectFromUrl(projects)?.id ?? null
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lastIndexRef = useRef(0);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((project) => project.categories.includes(activeCategory));
  }, [projects, activeCategory]);

  const filteredProjectsRef = useRef(filteredProjects);
  filteredProjectsRef.current = filteredProjects;

  const projectsRef = useRef(projects);
  projectsRef.current = projects;

  const selectedProject = useMemo(
    () =>
      selectedProjectId
        ? projects.find((project) => project.id === selectedProjectId) ?? null
        : null,
    [projects, selectedProjectId]
  );

  // Sync deep-link ?project=<id> on browser back/forward
  useEffect(() => {
    const handlePopState = () => {
      const matched = findProjectFromUrl(projectsRef.current);
      setSelectedProjectId(matched?.id ?? null);
      if (matched) {
        setActiveProjectAccent(matched.accentColor);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setSelectedProjectId(project.id);
    setActiveProjectAccent(project.accentColor);
    updateProjectUrlParam(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
    updateProjectUrlParam(null);
  }, []);

  const handleActivateProject = useCallback((project: ProjectItem) => {
    const list = filteredProjectsRef.current;
    const nextIndex = list.findIndex((item) => item.id === project.id);
    if (nextIndex !== -1 && nextIndex !== lastIndexRef.current) {
      lastIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
    setActiveProjectAccent(project.accentColor);
  }, []);

  const handleSelectCategory = (category: ProjectCategory) => {
    if (category === activeCategory) return;
    setActiveCategory(category);
    setActiveIndex(0);
    lastIndexRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  };

  const usePinnedHorizontal = filteredProjects.length >= 4;
  const filteredIdsKey = filteredProjects.map((project) => project.id).join('|');

  useEffect(() => {
    const currentList = filteredProjectsRef.current;
    const firstProject = currentList[0];
    if (firstProject) {
      setActiveProjectAccent(firstProject.accentColor);
    } else {
      setActiveProjectAccent(DEFAULT_PROJECT_ACCENT);
    }

    const track = trackRef.current;
    if (track) {
      gsap.set(track, { clearProps: 'transform' });
    }

    if (!usePinnedHorizontal) {
      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        setActiveProjectAccent(DEFAULT_PROJECT_ACCENT);
      };
    }

    const section = sectionRef.current;
    const viewport = viewportRef.current;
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

              const liveList = filteredProjectsRef.current;
              if (liveList.length === 0) return;

              const nextIndex = Math.min(
                liveList.length - 1,
                Math.floor(self.progress * liveList.length)
              );

              if (nextIndex !== lastIndexRef.current) {
                lastIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
                const activeItem = liveList[nextIndex];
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

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      mm.revert();
      gsap.set(track, { clearProps: 'transform' });
      setActiveProjectAccent(DEFAULT_PROJECT_ACCENT);
    };
  }, [filteredIdsKey, usePinnedHorizontal]);

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const getCategoryCount = (category: ProjectCategory): number => {
    if (category === 'all') return projects.length;
    return projects.filter((project) => project.categories.includes(category)).length;
  };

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
                {ui.totalBuildsLabel}:{' '}
                <span className="tabular-nums-strict text-accent-primary">
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </span>
            </div>

            {/* Desktop horizontal scroll progress rail (only when >= 4 projects engage pinned track) */}
            {usePinnedHorizontal ? (
              <div
                aria-hidden="true"
                className="no-print hidden h-1 w-48 overflow-hidden rounded-full bg-surface motion-safe:lg:block"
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

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label={ui.filterGroupAria}
          className="no-print mt-6 flex flex-wrap items-center gap-2"
        >
          {ui.categories.map((category) => {
            const isSelected = activeCategory === category.id;
            const count = getCategoryCount(category.id);
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectCategory(category.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary lg:min-h-0 lg:py-1.5 ${
                  isSelected
                    ? 'border-blueprint-active bg-accent-primary/15 font-semibold text-accent-primary'
                    : 'border-blueprint-border bg-surface/75 text-ink-secondary hover:border-blueprint-active hover:text-ink-primary'
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`tabular-nums-strict text-[10px] ${
                    isSelected ? 'text-accent-primary' : 'text-ink-secondary/75'
                  }`}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Viewport clips horizontal track when pinned (>= 4 projects); <= 3 projects use instant-scan grid */}
        <div
          ref={viewportRef}
          className={`mt-8 ${usePinnedHorizontal ? 'overflow-hidden lg:mt-6' : ''}`}
        >
          {filteredProjects.length > 0 ? (
            <div
              ref={trackRef}
              className={`projects-print-track grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${
                usePinnedHorizontal
                  ? 'motion-safe:lg:flex motion-safe:lg:w-max motion-safe:lg:flex-nowrap motion-safe:lg:gap-6 motion-safe:lg:will-change-transform'
                  : ''
              }`}
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isActive={index === activeIndex}
                  isHorizontalTrack={usePinnedHorizontal}
                  ui={ui}
                  onActivate={handleActivateProject}
                  onInspect={handleOpenProject}
                />
              ))}
            </div>
          ) : (
            <div className="blueprint-card flex flex-col items-center justify-center gap-4 rounded-lg p-10 text-center">
              <p className="font-mono text-xs tracking-[0.12em] text-ink-secondary">
                {ui.emptyFilterMessage}
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className="inline-flex h-10 items-center rounded border border-blueprint-active bg-surface px-4 font-mono text-xs tracking-[0.1em] text-accent-primary transition-colors hover:bg-accent-primary hover:text-canvas"
              >
                {ui.resetFilterLabel}
              </button>
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={selectedProject} ui={ui} onClose={handleCloseModal} />
    </section>
  );
}
