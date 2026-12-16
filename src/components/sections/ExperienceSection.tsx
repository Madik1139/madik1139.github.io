import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, ChevronDown, MapPin } from 'lucide-react';
import type { ChapterMeta, ExperienceItem } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import { ChapterHeader } from './ChapterHeader';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  readonly chapter: ChapterMeta;
  readonly experiences: readonly ExperienceItem[];
}

function createInitialExpandedState(
  experiences: readonly ExperienceItem[]
): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  for (const item of experiences) {
    initial[item.id] = Boolean(item.defaultExpanded);
  }
  return initial;
}

export function ExperienceSection({ chapter, experiences }: ExperienceSectionProps) {
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>(() =>
    createInitialExpandedState(experiences)
  );
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const progressLineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const progressLine = progressLineRef.current;
    if (!timeline || !progressLine) return;

    if (getPrefersReducedMotion()) {
      progressLine.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 72%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      );
    }, timeline);

    return () => {
      ctx.revert();
    };
  }, []);

  const toggleItem = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id={chapter.id}
      aria-labelledby="experience-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Timeline aligned left per PRD Chapter 03 */}
        <div className="lg:col-span-8">
          <ChapterHeader chapter={chapter} headingId="experience-heading" />

          <ol
            ref={timelineRef}
            className="relative mt-10 space-y-8 border-l border-blueprint-border pl-6 sm:pl-8"
          >
            {/* Dynamic scroll-driven timeline progress rail per PRD Chapter 03 */}
            <span
              ref={progressLineRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 -left-px h-full w-0.5 origin-top bg-accent-primary/85"
              style={{ transform: 'scaleY(0)' }}
            />
            {experiences.map((item, index) => {
              const isExpanded = Boolean(expandedMap[item.id]);
              const panelId = `exp-panel-${item.id}`;

              return (
                <li key={item.id} className="relative">
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-canvas transition-colors duration-200 sm:-left-[39px] ${
                      isExpanded || index === 0 ? 'bg-accent-primary' : 'bg-accent-secondary'
                    }`}
                  />

                  <article
                    className={`blueprint-card relative overflow-hidden rounded-lg p-6 transition-colors duration-200 ease-mechanical sm:p-7 ${
                      isExpanded ? 'border-blueprint-active' : 'hover:border-blueprint-active/60'
                    }`}
                  >
                    {/* Subtle background year watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-5 font-mono text-4xl font-bold tracking-tight text-ink-secondary/10 sm:text-5xl"
                    >
                      {item.yearLabel}
                    </span>

                    <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.12em]">
                      <span className="tabular-nums-strict text-accent-primary">{item.period}</span>
                      <span aria-hidden="true" className="text-blueprint-border">
                        /
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                        <MapPin
                          className="h-3.5 w-3.5 text-accent-secondary"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {item.location}
                      </span>
                    </div>

                    <div className="relative mt-3 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-accent-secondary">
                          <Briefcase className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                          <span>{item.company}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded border border-blueprint-border bg-surface px-3 py-2 font-mono text-[11px] tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary lg:min-h-0 lg:px-2.5 lg:py-1.5"
                      >
                        <span>{isExpanded ? 'COLLAPSE' : 'DETAILS'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ease-mechanical ${
                            isExpanded ? 'rotate-180 text-accent-primary' : 'text-ink-secondary'
                          }`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="relative mt-4 text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
                      {item.summary}
                    </p>

                    {/* Collapsible Achievements */}
                    <div
                      id={panelId}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,visibility] duration-200 ease-mechanical ${
                        isExpanded ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="relative mt-4 space-y-2 border-t border-blueprint-border pt-4 text-sm leading-[1.6] text-ink-primary/90">
                          {item.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-primary"
                              />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">
                      <ul className="flex flex-wrap gap-2">
                        {item.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded border border-blueprint-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <span className="tabular-nums-strict font-mono text-[10px] tracking-[0.12em] text-ink-secondary">
                        {item.achievements.length} LOGS
                      </span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right: Spatial Zone for 3D Core (desktop) */}
        <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:pt-20">
          <div className="rounded border border-blueprint-border/60 bg-canvas/45 px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            <span className="block text-accent-secondary">SECTOR 03 // 3D_OFFSET_RIGHT</span>
            <span className="mt-1 block text-ink-secondary/75">
              Core plates converge and orbit smoothly with timeline progression.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
