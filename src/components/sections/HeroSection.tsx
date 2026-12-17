import { useEffect, useRef, type MouseEvent } from 'react';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ChapterMeta, ProfileData } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToTarget, setHeroStageElement } from '../../state/scrollStore';

interface HeroSectionProps {
  readonly chapter: ChapterMeta;
  readonly profile: ProfileData;
  readonly webglSupported?: boolean;
}

export function HeroSection({
  chapter,
  profile,
  webglSupported = true,
}: HeroSectionProps) {
  const hasResumePdf = hasPublicAsset(profile.resumePdf.url);
  const heroStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setHeroStageElement(heroStageRef.current);
    return () => {
      setHeroStageElement(null);
    };
  }, []);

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
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Mobile / Tablet: Transparent 3D preview window so the wireframe core is visible above the fold */}
        <div
          aria-hidden="true"
          className="relative flex h-40 w-full items-start justify-between rounded-lg border border-blueprint-border/50 p-3 sm:h-48 lg:hidden"
        >
          <span className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-accent-primary" />
          <span className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-accent-primary" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-accent-primary" />
          <span className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-accent-primary" />
          <span className="rounded border border-blueprint-border/60 bg-canvas/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
            CORE_STAGE
          </span>
          <span className="rounded border border-blueprint-border/60 bg-canvas/80 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-secondary backdrop-blur-sm">
            {webglSupported ? 'WIREFRAME_LIVE' : 'STATIC_BLUEPRINT'}
          </span>
        </div>

        {/* Left: Editorial Overview */}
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
          <div className="relative rounded-lg border border-blueprint-border/50 bg-transparent p-4">
            {/* Corner brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
            <span className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

            <div className="flex items-center justify-between rounded border border-blueprint-border/60 bg-canvas/80 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
              <span>VIEWPORT // CORE_STAGE</span>
              <span className="text-accent-secondary">
                {webglSupported ? 'WEBGL_LIVE' : 'STATIC_BLUEPRINT'}
              </span>
            </div>

            {/* Dedicated 3D wireframe optical framing zone (tracked live by CameraRig) */}
            <div
              ref={heroStageRef}
              aria-hidden="true"
              className="relative mt-4 h-[320px] w-full rounded border border-dashed border-blueprint-border/60 xl:h-[360px]"
            >
              <span className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50" />
              <span className="pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50" />
              <span className="pointer-events-none absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50" />
              <span className="pointer-events-none absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
