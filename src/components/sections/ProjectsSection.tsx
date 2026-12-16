import { useState } from 'react';
import { ExternalLink, FolderGit2, Layers3 } from 'lucide-react';
import type { ChapterMeta, ProjectItem } from '../../data/cvData';
import { ChapterHeader } from './ChapterHeader';

interface ProjectsSectionProps {
  readonly chapter: ChapterMeta;
  readonly projects: readonly ProjectItem[];
}

function ProjectCard({ project }: { readonly project: ProjectItem }) {
  const [thumbnailMissing, setThumbnailMissing] = useState(false);

  return (
    <article className="blueprint-card flex flex-col overflow-hidden rounded-lg transition-colors duration-200 ease-mechanical hover:border-blueprint-active">
      {/* Top accent indicator line */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: project.accentColor }}
        aria-hidden="true"
      />

      {/* 16:10 Preview Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-blueprint-border bg-surface">
        {!thumbnailMissing ? (
          <img
            src={project.thumbnailUrl}
            alt={project.thumbnailAlt}
            onError={() => setThumbnailMissing(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <Layers3
              className="h-9 w-9 text-accent-secondary/70"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="mt-3 font-mono text-xs tracking-[0.14em] text-ink-primary">
              {project.code} // PREVIEW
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
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-[0.12em] text-accent-secondary">
          {project.role.toUpperCase()}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
          {project.shortDescription}
        </p>

        {/* Tech Stack */}
        <ul className="mt-5 flex flex-wrap gap-2">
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
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-blueprint-border pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-accent-primary transition-colors hover:text-ink-primary"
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
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-ink-secondary transition-colors hover:text-ink-primary"
            >
              <FolderGit2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>SOURCE CODE</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ chapter, projects }: ProjectsSectionProps) {
  return (
    <section
      id={chapter.id}
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ChapterHeader chapter={chapter} headingId="projects-heading" />
          <p className="font-mono text-xs tracking-[0.14em] text-ink-secondary">
            TOTAL_BUILDS:{' '}
            <span className="tabular-nums-strict text-accent-primary">
              {String(projects.length).padStart(2, '0')}
            </span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
