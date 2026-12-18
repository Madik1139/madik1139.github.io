import { useEffect, useRef, type MouseEvent } from 'react';
import { ArrowDown, Download, MapPin, Printer } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ChapterMeta, ProfileData, UIStrings } from '../../data/cvData';
import { getPrefersReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToTarget, setHeroStageElement } from '../../state/scrollStore';
import { CadRegistrationMarks } from '../hud/CadRegistrationMarks';

interface HeroSectionProps {
  readonly chapter: ChapterMeta;
  readonly profile: ProfileData;
  readonly ui: UIStrings['hero'];
  readonly webglSupported?: boolean;
}

export function HeroSection({
  chapter,
  profile,
  ui,
  webglSupported = true,
}: HeroSectionProps) {
  const hasResumePdf = hasPublicAsset(profile.resumePdf.url);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const mobileStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const syncStageElement = () => {
      setHeroStageElement(
        desktopQuery.matches ? desktopStageRef.current : mobileStageRef.current
      );
    };

    syncStageElement();
    desktopQuery.addEventListener('change', syncStageElement);
    return () => {
      desktopQuery.removeEventListener('change', syncStageElement);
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
        {/* Left (First on Mobile): Editorial Overview */}
        <div className="flex flex-col items-start gap-5 rounded-lg bg-canvas/80 p-4 backdrop-blur-sm sm:gap-6 sm:p-6 lg:col-span-7 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs font-medium tracking-[0.16em]">
            <span className="text-accent-primary">{chapter.code} //</span>
            <span className="text-ink-secondary">{chapter.blueprintSubtitle}</span>
          </div>

          <div className="space-y-3.5 sm:space-y-4">
            <h1
              id="hero-heading"
              className="text-[2.15rem] font-bold leading-[1.06] tracking-tight text-ink-primary sm:text-[3.1rem] lg:text-[3.75rem]"
            >
              {profile.fullName}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.1em] text-ink-secondary sm:text-sm">
              <span className="text-ink-primary">{profile.role}</span>
              <span aria-hidden="true" className="hidden text-blueprint-border sm:inline">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>

          <p className="max-w-2xl text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
            <a
              href="#about"
              onClick={handleInspectProfile}
              className="inline-flex h-11 items-center gap-2 rounded border border-accent-primary bg-accent-primary px-4 font-mono text-xs font-semibold tracking-[0.1em] text-canvas transition-colors duration-200 ease-mechanical hover:bg-accent-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:h-10"
            >
              <span>{ui.inspectProfileLabel}</span>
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
                onClick={() => window.print()}
                className="inline-flex h-11 items-center gap-2 rounded border border-blueprint-border bg-surface/75 px-4 font-mono text-xs font-medium tracking-[0.1em] text-ink-primary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:bg-surface-elevated hover:text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10"
              >
                <Printer className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.5} aria-hidden="true" />
                <span>{profile.resumePdf.printFallbackLabel.toUpperCase()}</span>
              </button>
            )}
          </div>

          {/* Scroll Cue */}
          <div className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-ink-secondary sm:mt-6">
            <span className="h-px w-10 bg-accent-primary/70" aria-hidden="true" />
            <span>{profile.scrollCueText}</span>
          </div>
        </div>

        {/* Mobile / Tablet: Dedicated 3D CAD Stage below profile brief (tracked live by CameraRig) */}
        <div aria-hidden="true" className="lg:hidden">
          <div className="relative rounded-lg border border-blueprint-border/50 bg-transparent p-3.5">
            <CadRegistrationMarks offset="tight" />

            <div className="flex items-center justify-between rounded border border-blueprint-border/60 bg-canvas/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
              <span>{ui.mobileStageLabel}</span>
              <span className="text-accent-primary">
                {webglSupported ? ui.webglLiveLabel : ui.staticBlueprintLabel}
              </span>
            </div>

            <div
              ref={mobileStageRef}
              className="relative mt-3 h-48 w-full rounded border border-dashed border-blueprint-border/60 sm:h-56"
            >
              <span className="pointer-events-none absolute top-0 left-1/2 h-2 w-px -translate-x-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute top-1/2 left-0 h-px w-2 -translate-y-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute top-1/2 right-0 h-px w-2 -translate-y-1/2 bg-accent-primary/55" />
            </div>

            <div className="mt-2 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.14em] text-ink-secondary/80">
              <span>{ui.sheetTag}</span>
              <span>MODULAR_CORE</span>
            </div>
          </div>
        </div>

        {/* Right: Transparent Technical Reticle framing the live 3D Modular Core (desktop only) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative rounded-lg border border-blueprint-border/50 bg-transparent p-4">
            <CadRegistrationMarks offset="tight" />

            <div className="flex items-center justify-between rounded border border-blueprint-border/60 bg-canvas/80 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-ink-secondary backdrop-blur-sm">
              <span>{ui.desktopStageLabel}</span>
              <span className="text-accent-primary">
                {webglSupported ? ui.webglLiveLabel : ui.staticBlueprintLabel}
              </span>
            </div>

            {/* Dedicated 3D wireframe optical framing zone (tracked live by CameraRig) */}
            <div
              ref={desktopStageRef}
              aria-hidden="true"
              className="relative mt-4 h-[320px] w-full rounded border border-dashed border-blueprint-border/60 xl:h-[360px]"
            >
              <span className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-accent-primary/55" />
              <span className="pointer-events-none absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-accent-primary/55" />
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.14em] text-ink-secondary/80">
              <span>{ui.sheetTag}</span>
              <span>MODULAR_CORE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
