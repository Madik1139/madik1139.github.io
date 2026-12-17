import { useEffect, useState } from 'react';
import { Cpu, Layers, Server } from 'lucide-react';
import type { ChapterMeta, SkillGroup, SkillHighlightLayer } from '../../data/cvData';
import { setHighlightedLayer } from '../../state/scrollStore';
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

interface SkillModuleCardProps {
  readonly group: SkillGroup;
  readonly isHighlighted: boolean;
  readonly isPinned: boolean;
  readonly layoutClassName?: string;
  readonly onHover: (target: SkillGroup['meshTarget']) => void;
  readonly onHoverEnd: () => void;
  readonly onTogglePin: (target: SkillGroup['meshTarget']) => void;
}

function SkillModuleCard({
  group,
  isHighlighted,
  isPinned,
  layoutClassName = '',
  onHover,
  onHoverEnd,
  onTogglePin,
}: SkillModuleCardProps) {
  return (
    <article
      tabIndex={0}
      aria-pressed={isPinned}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          onHover(group.meshTarget);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          onHoverEnd();
        }
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) {
          onHover(group.meshTarget);
        }
      }}
      onBlur={onHoverEnd}
      onClick={() => onTogglePin(group.meshTarget)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onTogglePin(group.meshTarget);
        }
      }}
      className={`blueprint-card cursor-pointer rounded-lg p-5 transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:p-6 lg:p-5 ${
        isHighlighted
          ? 'border-blueprint-active bg-surface/85'
          : 'hover:border-blueprint-active'
      } ${layoutClassName}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-blueprint-border pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em]">
          <SkillGroupIcon target={group.meshTarget} />
          <span className="text-accent-primary">{group.code}</span>
        </div>
        <span
          className={`rounded border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] transition-colors duration-200 ${
            isHighlighted
              ? 'border-blueprint-active bg-accent-primary/15 text-accent-primary'
              : 'border-blueprint-border bg-surface text-accent-secondary'
          }`}
        >
          {isPinned ? `${group.meshLabel} • PINNED` : group.meshLabel}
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

const LAYER_HUD_LABELS: Record<SkillHighlightLayer, string> = {
  none: 'HOVER TO PREVIEW • CLICK TO PIN',
  frontend: 'ACTIVE // Layer_Frontend (+Y)',
  logic: 'ACTIVE // Layer_Logic (00)',
  infra: 'ACTIVE // Layer_Infra (-Y)',
};

export function SkillsSection({ chapter, skillGroups }: SkillsSectionProps) {
  const [hoveredLayer, setHoveredLayer] = useState<SkillHighlightLayer>('none');
  const [pinnedLayer, setPinnedLayer] = useState<SkillHighlightLayer>('none');

  const activeLayer: SkillHighlightLayer =
    hoveredLayer !== 'none' ? hoveredLayer : pinnedLayer;

  useEffect(() => {
    setHighlightedLayer(activeLayer);
  }, [activeLayer]);

  useEffect(() => {
    return () => {
      setHighlightedLayer('none');
    };
  }, []);

  const handleHover = (target: SkillGroup['meshTarget']) => {
    setHoveredLayer(target);
  };

  const handleHoverEnd = () => {
    setHoveredLayer('none');
  };

  const handleTogglePin = (target: SkillGroup['meshTarget']) => {
    setPinnedLayer((prev) => (prev === target ? 'none' : target));
  };

  const getDesktopGridPlacement = (index: number): string => {
    const isLeft = index % 2 === 0;
    const row = Math.floor(index / 2);
    const colClass = isLeft ? 'lg:col-start-1 lg:col-span-4' : 'lg:col-start-9 lg:col-span-4';
    const rowClass = row === 0 ? 'lg:row-start-1' : row === 1 ? 'lg:row-start-2' : 'lg:row-start-3';
    // When there are 3 modules, center the lone right-column card vertically across both rows
    const verticalBalance =
      skillGroups.length === 3 && !isLeft && row === 0
        ? 'lg:row-span-2 lg:self-center'
        : !isLeft && row === 0
          ? 'lg:mt-10'
          : '';
    return `${colClass} ${rowClass} ${verticalBalance}`.trim();
  };

  return (
    <section
      id={chapter.id}
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <ChapterHeader chapter={chapter} align="center" headingId="skills-heading" />

        {/* Sequential DOM order (MOD-01 -> MOD-02 -> MOD-03) on mobile/tablet; split around exploded core on desktop */}
        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {skillGroups.map((group, index) => (
            <SkillModuleCard
              key={group.id}
              group={group}
              isHighlighted={activeLayer === group.meshTarget}
              isPinned={pinnedLayer === group.meshTarget}
              layoutClassName={getDesktopGridPlacement(index)}
              onHover={handleHover}
              onHoverEnd={handleHoverEnd}
              onTogglePin={handleTogglePin}
            />
          ))}

          {/* Transparent spatial corridor framing the live exploded 3D ModularCore */}
          <div className="pointer-events-none hidden lg:col-start-5 lg:col-span-4 lg:row-start-1 lg:row-span-2 lg:flex lg:min-h-[480px] lg:flex-col lg:items-center lg:justify-between lg:py-4">
            <div className="w-full rounded border border-blueprint-border bg-canvas/65 px-3 py-2 text-center font-mono text-[11px] tracking-[0.14em] text-accent-secondary backdrop-blur-sm">
              EXPLODED_VIEW // CORE_INSPECTION
            </div>

            <div className="w-full rounded border border-blueprint-border bg-canvas/65 px-3 py-2 text-center font-mono text-[11px] tracking-[0.14em] backdrop-blur-sm">
              <span
                className={
                  activeLayer === 'none' ? 'text-ink-secondary' : 'text-accent-primary'
                }
              >
                {LAYER_HUD_LABELS[activeLayer]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
