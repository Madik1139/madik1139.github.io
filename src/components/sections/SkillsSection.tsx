import { Cpu, Layers, Server } from 'lucide-react';
import type { ChapterMeta, SkillGroup } from '../../data/cvData';
import { ChapterHeader } from './ChapterHeader';

interface SkillsSectionProps {
  readonly chapter: ChapterMeta;
  readonly skillGroups: readonly SkillGroup[];
}

function SkillGroupIcon({ target }: { readonly target: SkillGroup['meshTarget'] }) {
  switch (target) {
    case 'frontend':
      return <Layers className="h-4 w-4 text-accent-secondary" strokeWidth={1.5} aria-hidden="true" />;
    case 'logic':
      return <Cpu className="h-4 w-4 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />;
    case 'infra':
      return <Server className="h-4 w-4 text-accent-secondary" strokeWidth={1.5} aria-hidden="true" />;
  }
}

function SkillModuleCard({ group }: { readonly group: SkillGroup }) {
  return (
    <article className="blueprint-card rounded-lg p-6 transition-colors duration-200 ease-mechanical hover:border-blueprint-active">
      <div className="flex items-center justify-between gap-3 border-b border-blueprint-border pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em]">
          <SkillGroupIcon target={group.meshTarget} />
          <span className="text-accent-primary">{group.code}</span>
        </div>
        <span className="rounded border border-blueprint-border bg-surface px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-accent-secondary">
          {group.meshLabel}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
        {group.title}
      </h3>
      <p className="mt-2 text-sm leading-[1.6] text-ink-secondary">{group.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            className="inline-flex items-center gap-1.5 rounded border border-blueprint-border bg-surface/80 px-2.5 py-1 font-mono text-xs text-ink-primary"
          >
            <span>{skill.name}</span>
            {skill.level ? (
              <span className="text-[10px] text-ink-secondary">/ {skill.level}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function SkillsSection({ chapter, skillGroups }: SkillsSectionProps) {
  const leftGroups = skillGroups.filter((_, index) => index % 2 === 0);
  const rightGroups = skillGroups.filter((_, index) => index % 2 === 1);

  return (
    <section
      id={chapter.id}
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <ChapterHeader chapter={chapter} align="center" headingId="skills-heading" />

        {/* Asymmetric split around center exploded-core corridor on desktop */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            {leftGroups.map((group) => (
              <SkillModuleCard key={group.id} group={group} />
            ))}
          </div>

          {/* Center corridor reserved for Phase 3 Exploded View */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-center lg:justify-center lg:py-12">
            <div className="w-full rounded border border-dashed border-blueprint-border/70 bg-canvas/40 px-4 py-6 text-center font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
              <span className="block text-accent-primary">EXPLODED_VIEW // CORRIDOR</span>
              <div className="mt-4 flex flex-col gap-2 text-[10px] text-accent-secondary/85">
                <span className="rounded border border-blueprint-border/60 py-1.5">+Y · Layer_Frontend</span>
                <span className="rounded border border-blueprint-active/60 py-1.5 text-accent-primary">
                  00 · Layer_Logic
                </span>
                <span className="rounded border border-blueprint-border/60 py-1.5">-Y · Layer_Infra</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4 lg:pt-10">
            {rightGroups.map((group) => (
              <SkillModuleCard key={group.id} group={group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
