import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers3 } from 'lucide-react';
import { hasPublicAsset } from '../../data/assetPaths';
import type { ProjectGalleryItem, UIStrings } from '../../data/cvData';
import { CadRegistrationMarks } from '../hud/CadRegistrationMarks';

interface ProjectGalleryProps {
  readonly projectCode: string;
  readonly slides: readonly ProjectGalleryItem[];
  readonly activeIndex: number;
  readonly onSelectIndex: (index: number) => void;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly previewPendingLabel: string;
  readonly modalLabels: UIStrings['projects']['modal'];
}

export function ProjectGallery({
  projectCode,
  slides,
  activeIndex,
  onSelectIndex,
  onPrev,
  onNext,
  previewPendingLabel,
  modalLabels,
}: ProjectGalleryProps) {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const currentSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    setFailedUrls({});
  }, [projectCode]);

  if (!currentSlide) return null;

  const isAssetMissing =
    !hasPublicAsset(currentSlide.url) || Boolean(failedUrls[currentSlide.url]);
  const hasMultiple = slides.length > 1;
  const counterLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;

  return (
    <div className="overflow-hidden rounded border border-blueprint-border bg-canvas">
      {/* 16:10 Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
        {!isAssetMissing ? (
          <img
            src={currentSlide.url}
            alt={currentSlide.alt}
            onError={() =>
              setFailedUrls((prev) => ({ ...prev, [currentSlide.url]: true }))
            }
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="blueprint-grid-minor relative flex h-full w-full flex-col items-center justify-center bg-canvas/95 px-6 py-8 text-center">
            <CadRegistrationMarks offset="normal" tone="subtle" />
            <span className="rounded border border-blueprint-border bg-surface/80 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-accent-primary">
              {projectCode} // {currentSlide.tag}
            </span>
            <Layers3
              className="mt-4 h-9 w-9 text-accent-primary/80"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-primary/90 sm:text-sm">
              {currentSlide.caption}
            </p>
            <span className="mt-2 font-mono text-[10px] tracking-[0.12em] text-ink-secondary">
              {previewPendingLabel}
            </span>
          </div>
        )}

        {/* Top-Right Slide Badge */}
        {hasMultiple ? (
          <div className="tabular-nums-strict pointer-events-none absolute top-3 right-3 rounded border border-blueprint-border bg-canvas/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-accent-primary backdrop-blur-sm">
            {modalLabels.galleryViewPrefix} {counterLabel}
          </div>
        ) : null}
      </div>

      {/* Caption & Multi-Slide Navigation Strip */}
      <div className="flex flex-col gap-2.5 border-t border-blueprint-border bg-surface/75 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[11px] text-ink-secondary" title={currentSlide.caption}>
            <span className="mr-2 text-accent-primary">{currentSlide.tag}</span>
            <span className="text-ink-primary/90">{currentSlide.caption}</span>
          </p>
        </div>

        {hasMultiple ? (
          <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
            <div className="flex items-center gap-1" role="tablist" aria-label="Gallery views">
              {slides.map((slide, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={slide.tag}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${modalLabels.galleryViewPrefix} ${index + 1}: ${slide.tag}`}
                    onClick={() => onSelectIndex(index)}
                    className={`tabular-nums-strict inline-flex h-8 min-w-[28px] items-center justify-center rounded border px-1.5 font-mono text-[10px] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                      isSelected
                        ? 'border-blueprint-active bg-accent-primary/15 font-semibold text-accent-primary'
                        : 'border-blueprint-border bg-canvas/70 text-ink-secondary hover:border-blueprint-active hover:text-ink-primary'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onPrev}
                aria-label={modalLabels.galleryPrevAria}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-blueprint-border bg-canvas/70 text-ink-secondary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label={modalLabels.galleryNextAria}
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-blueprint-border bg-canvas/70 text-ink-secondary transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
