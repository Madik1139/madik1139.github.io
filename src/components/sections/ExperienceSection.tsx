import { Briefcase, MapPin } from 'lucide-react';
import type { ChapterMeta, ExperienceItem } from '../../data/cvData';
import { ChapterHeader } from './ChapterHeader';

interface ExperienceSectionProps {
  readonly chapter: ChapterMeta;
  readonly experiences: readonly ExperienceItem[];
}

export function ExperienceSection({ chapter, experiences }: ExperienceSectionProps) {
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

          <ol className="relative mt-10 space-y-8 border-l border-blueprint-border pl-6 sm:pl-8">
            {experiences.map((item, index) => (
              <li key={item.id} className="relative">
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-canvas sm:-left-[39px] ${
                    index === 0 ? 'bg-accent-primary' : 'bg-accent-secondary'
                  }`}
                />

                <article className="blueprint-card relative overflow-hidden rounded-lg p-6 sm:p-7">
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
                      <MapPin className="h-3.5 w-3.5 text-accent-secondary" strokeWidth={1.5} aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  <div className="relative mt-3">
                    <h3 className="text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-accent-secondary">
                      <Briefcase className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{item.company}</span>
                    </p>
                  </div>

                  <p className="relative mt-4 text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
                    {item.summary}
                  </p>

                  {/* Achievements (static in Phase 1; interactive expand/collapse in Phase 2) */}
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

                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {item.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-blueprint-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: Spatial Zone reserved for Phase 3 3D Core */}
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
