import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, FolderGit2, Layers3 } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ProjectItem } from '../../data/cvData';

interface ProjectCardProps {
  readonly project: ProjectItem;
  readonly isActive: boolean;
  readonly isHorizontalTrack?: boolean;
  readonly onActivate: (project: ProjectItem) => void;
  readonly onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  isActive,
  isHorizontalTrack = false,
  onActivate,
  onInspect,
}: ProjectCardProps) {
  const [thumbnailMissing, setThumbnailMissing] = useState<boolean>(
    () => !hasPublicAsset(project.thumbnailUrl)
  );

  useEffect(() => {
    setThumbnailMissing(!hasPublicAsset(project.thumbnailUrl));
  }, [project.thumbnailUrl]);

  const handleInspect = () => {
    onActivate(project);
    onInspect(project);
  };

  return (
    <article
      onMouseEnter={() => onActivate(project)}
      onFocus={() => onActivate(project)}
      className={`blueprint-card group flex flex-col overflow-hidden rounded-lg transition-colors duration-200 ease-mechanical ${
        isHorizontalTrack
          ? 'motion-safe:lg:w-[460px] motion-safe:lg:shrink-0 motion-safe:xl:w-[500px]'
          : ''
      } ${isActive ? 'border-blueprint-active' : 'hover:border-blueprint-active'}`}
    >
      {/* Top accent indicator line */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: project.accentColor }}
        aria-hidden="true"
      />

      {/* Clickable 16:10 Preview Frame */}
      <button
        type="button"
        onClick={handleInspect}
        aria-label={`Inspect case study for ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-blueprint-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-primary"
      >
        {!thumbnailMissing ? (
          <img
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt}
            onError={() => setThumbnailMissing(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-mechanical group-hover:scale-[1.02]"
          />
        ) : (
          <div className="blueprint-grid-minor relative flex h-full w-full flex-col items-center justify-center bg-canvas/95 p-6 text-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-accent-secondary/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-accent-secondary/60"
            />
            <Layers3
              className="h-9 w-9 text-accent-secondary/75 transition-colors duration-200 group-hover:text-accent-primary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="mt-3 font-mono text-xs tracking-[0.14em] text-ink-primary">
              {project.code} // BLUEPRINT_PREVIEW
            </span>
            <span className="mt-1 font-mono text-[10px] text-ink-secondary">
              [TODO: Add {project.thumbnailUrl}]
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 rounded border border-blueprint-border bg-canvas/85 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-accent-primary">
          {project.code}
        </div>
        <div className="tabular-nums-strict absolute top-3 right-3 rounded border border-blueprint-border bg-canvas/85 px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
          {project.year}
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-5">
        <p className="font-mono text-[11px] tracking-[0.12em] text-accent-secondary">
          {project.role.toUpperCase()}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
          <button
            type="button"
            onClick={handleInspect}
            className="text-left transition-colors duration-200 ease-mechanical hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
          {project.shortDescription}
        </p>

        {/* Tech Stack */}
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-blueprint-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-primary"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-blueprint-border pt-4">
          <button
            type="button"
            onClick={handleInspect}
            className="inline-flex h-11 items-center gap-1.5 rounded border border-blueprint-active bg-surface px-3.5 font-mono text-[11px] font-medium tracking-[0.1em] text-accent-primary transition-colors duration-200 ease-mechanical hover:bg-accent-primary hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
          >
            <span>CASE STUDY</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2 lg:gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>LIVE</span>
              </a>
            ) : null}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10"
              >
                <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>CODE</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
