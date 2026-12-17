import type { MouseEvent } from 'react';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ChapterMeta, ProfileData } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToTarget } from '../../state/scrollStore';

interface HeroSectionProps {
  readonly chapter: ChapterMeta;
  readonly profile: ProfileData;
}

export function HeroSection({ chapter, profile }: HeroSectionProps) {
  const hasResumePdf = hasPublicAsset(profile.resumePdf.url);

  const handleInspectProfile = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTarget('#about', { immediate: getPrefersReducedMotion() });
  };

  return (
    <section
      id={chapter.id}
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center pt-32 pb-16 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Editorial Prolog */}
        <div className="flex flex-col items-start gap-6 rounded-lg bg-canvas/75 p-4 backdrop-blur-sm sm:p-6 lg:col-span-7 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs font-medium tracking-[0.16em]">
            <span className="text-accent-primary">{chapter.code} //</span>
            <span className="text-accent-secondary">{chapter.blueprintSubtitle}</span>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink-primary sm:text-[3.25rem] lg:text-[4rem]"
            >
              {profile.fullName}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.12em] text-ink-secondary sm:text-sm">
              <span className="text-ink-primary">{profile.role}</span>
              <span aria-hidden="true" className="hidden text-blueprint-border sm:inline">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent-secondary" strokeWidth={1.5} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>

          <p className="max-w-2xl text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#about"
              onClick={handleInspectProfile}
              className="inline-flex h-11 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-4 font-mono text-xs font-semibold tracking-[0.1em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:h-10"
            >
              <span>INSPECT PROFILE</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>

            {hasResumePdf ? (
              <a
                href={profile.resumePdf.url}
                download={profile.resumePdf.fileName}
                className="inline-flex h-11 items-center gap-2 rounded border border-blueprint-border bg-surface/75 px-4 font-mono text-xs font-medium tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
              >
                <Download className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />
                <span>{profile.resumePdf.buttonLabel.toUpperCase()}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="Add public/assets/cv-resume.pdf to enable PDF download"
                className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded border border-blueprint-border bg-surface/60 px-4 font-mono text-xs font-medium tracking-[0.1em] text-ink-secondary opacity-70 sm:h-10"
              >
                <Download className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.5} aria-hidden="true" />
                <span>{profile.resumePdf.buttonLabel.toUpperCase()}</span>
              </button>
            )}
          </div>

          {/* Scroll Cue */}
          <div className="mt-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-ink-secondary">
            <span className="h-px w-10 bg-accent-primary/70" aria-hidden="true" />
            <span>{profile.scrollCueText}</span>
          </div>
        </div>

        {/* Right: Transparent Technical Reticle framing the live 3D Modular Core (desktop only) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative rounded-lg border border-blueprint-border/70 bg-canvas/25 p-5">
            {/* Corner brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
            <span className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

            <div className="flex items-center justify-between border-b border-blueprint-border/70 pb-3 font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
              <span>VIEWPORT // CORE_STAGE</span>
              <span className="text-accent-secondary">WIREFRAME_LIVE</span>
            </div>

            <div className="my-5 flex aspect-square max-h-60 w-full flex-col items-center justify-end rounded border border-dashed border-blueprint-border/80 p-4 text-center">
              <p className="rounded border border-blueprint-border bg-canvas/75 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
                MODULAR_CORE // PIVOT (0, 0, 0)
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded border border-blueprint-border/70 bg-canvas/75 px-3 py-2.5 font-mono text-[11px] tracking-[0.12em] text-ink-secondary backdrop-blur-sm">
              <div>
                <span className="block text-ink-secondary/85">STATUS</span>
                <span className="text-status-live">{profile.availability.state.toUpperCase()}</span>
              </div>
              <div>
                <span className="block text-ink-secondary/85">CHAPTERS</span>
                <span className="tabular-nums-strict text-ink-primary">00 — 06</span>
              </div>
              <div>
                <span className="block text-ink-secondary/85">MODE</span>
                <span className="text-accent-secondary">WEBGL_LIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
