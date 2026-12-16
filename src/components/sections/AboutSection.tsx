import { useState } from 'react';
import { ScanLine } from 'lucide-react';
import type { ChapterMeta, ProfileData } from '../../data/cvData';
import { ChapterHeader } from './ChapterHeader';

interface AboutSectionProps {
  readonly chapter: ChapterMeta;
  readonly profile: ProfileData;
}

export function AboutSection({ chapter, profile }: AboutSectionProps) {
  const { about } = profile;
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <section
      id={chapter.id}
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Left: Spatial Zone for 3D Core (desktop) + Technical Calibration Note */}
        <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:gap-4 lg:pt-14">
          <div className="rounded border border-blueprint-border/60 bg-canvas/45 px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            <span className="block text-accent-secondary">SECTOR 01 // 3D_OFFSET_LEFT</span>
            <span className="mt-1 block text-ink-secondary/75">
              Shell_Outer transitions from wireframe to matte solid surface.
            </span>
          </div>
        </div>

        {/* Right: Asymmetric Editorial Profile + Static 4:5 Portrait Frame */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:col-span-8">
          <div className="md:col-span-7">
            <ChapterHeader chapter={chapter} headingId="about-heading" />

            <div className="blueprint-card mt-6 rounded-lg p-6 sm:p-7">
              <h3 className="text-lg font-semibold leading-[1.3] text-ink-primary sm:text-xl">
                {about.headline}
              </h3>

              <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.65] text-ink-secondary sm:text-base">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Metrics Strip */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-blueprint-border pt-5 sm:grid-cols-3">
                {about.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <dt className="font-mono text-[11px] font-medium tracking-[0.12em] text-ink-secondary">
                      {metric.label}
                    </dt>
                    <dd className="tabular-nums-strict text-lg font-semibold text-ink-primary">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 4:5 Blueprint Portrait Frame (upgraded to interactive PhotoRevealLens in Phase 2) */}
          <div className="md:col-span-5">
            <div className="blueprint-card relative overflow-hidden rounded-lg p-3">
              {/* Corner brackets */}
              <span className="pointer-events-none absolute top-0 left-0 z-10 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
              <span className="pointer-events-none absolute top-0 right-0 z-10 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
              <span className="pointer-events-none absolute bottom-0 left-0 z-10 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
              <span className="pointer-events-none absolute right-0 bottom-0 z-10 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded border border-blueprint-border bg-surface">
                {!imageMissing ? (
                  <img
                    src={about.photoReveal.blueprintImageUrl}
                    alt={about.photoReveal.alt}
                    onError={() => setImageMissing(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <ScanLine
                      className="h-10 w-10 text-accent-secondary/75"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-mono text-xs font-medium tracking-[0.14em] text-ink-primary">
                      {about.photoReveal.scanLabel}
                    </p>
                    <p className="mt-2 font-mono text-[11px] leading-relaxed text-ink-secondary">
                      [TODO: Add public/assets/photo-blueprint.webp &amp; photo-real.webp (800x1000)]
                    </p>
                  </div>
                )}

                {/* HUD label strip */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded border border-blueprint-border bg-canvas/85 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em]">
                  <span className="text-accent-primary">{about.photoReveal.scanLabel}</span>
                  <span className="text-ink-secondary">
                    {about.photoReveal.toggleLabels.blueprint} / {about.photoReveal.toggleLabels.real}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
