import type { ChapterMeta, ProfileData } from '../../data/cvData';
import { PhotoRevealLens } from '../interactive/PhotoRevealLens';
import { ChapterHeader } from './ChapterHeader';

interface AboutSectionProps {
  readonly chapter: ChapterMeta;
  readonly profile: ProfileData;
}

export function AboutSection({ chapter, profile }: AboutSectionProps) {
  const { about } = profile;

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

        {/* Right: Asymmetric Editorial Profile + Interactive 4:5 Photo Reveal Lens */}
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
                  <div key={metric.label} className="flex flex-col justify-between gap-1">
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

          {/* 4:5 Interactive Photo Reveal Lens */}
          <div className="md:col-span-5">
            <PhotoRevealLens config={about.photoReveal} />
          </div>
        </div>
      </div>
    </section>
  );
}
