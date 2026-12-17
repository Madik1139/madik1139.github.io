import type { Ref } from 'react';
import {
  Lock,
  Maximize2,
  Minimize2,
  Move3d,
  SlidersHorizontal,
  Unlock,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { SandboxData } from '../../data/cvData';

interface SandboxViewportStageProps {
  readonly stageRef: Ref<HTMLDivElement>;
  readonly sandbox: SandboxData;
  readonly activeMeshName: string;
  readonly isFullscreen: boolean;
  readonly isTouchFirst: boolean;
  readonly touchControlEnabled: boolean;
  readonly wheelZoomEnabled: boolean;
  readonly isOrbitInteractive: boolean;
  readonly shouldPreventLenis: boolean;
  readonly controlsVisible?: boolean;
  readonly onToggleControls?: () => void;
  readonly onToggleWheelZoom: () => void;
  readonly onZoomStep: (delta: number) => void;
  readonly onToggleFullscreen: () => void;
}

export function SandboxViewportStage({
  stageRef,
  sandbox,
  activeMeshName,
  isFullscreen,
  isTouchFirst,
  touchControlEnabled,
  wheelZoomEnabled,
  isOrbitInteractive,
  shouldPreventLenis,
  controlsVisible = true,
  onToggleControls,
  onToggleWheelZoom,
  onZoomStep,
  onToggleFullscreen,
}: SandboxViewportStageProps) {
  const dragHint = isTouchFirst
    ? touchControlEnabled || isFullscreen
      ? sandbox.dragHintMobileActive
      : 'SCROLL SAFE VIEWPORT'
    : isFullscreen
      ? `${sandbox.dragHintDesktop} • ESC EXIT`
      : sandbox.dragHintDesktop;

  return (
    <div
      ref={stageRef}
      data-lenis-prevent={shouldPreventLenis ? '' : undefined}
      onContextMenu={(event) => {
        if (isOrbitInteractive) {
          event.preventDefault();
        }
      }}
      role="region"
      aria-label={
        isFullscreen
          ? 'Fullscreen interactive 3D ModularCore inspection viewport'
          : 'Interactive 3D ModularCore inspection viewport'
      }
      className={`relative select-none rounded-lg border bg-transparent transition-colors duration-200 ${
        isFullscreen
          ? 'min-h-0 flex-1'
          : 'mt-3 h-[360px] sm:h-[460px] lg:h-[clamp(440px,56vh,620px)]'
      } ${
        isOrbitInteractive
          ? 'cursor-grab border-blueprint-active active:cursor-grabbing'
          : 'border-blueprint-border'
      }`}
      style={{
        touchAction: isTouchFirst && !touchControlEnabled && !isFullscreen ? 'pan-y' : undefined,
      }}
    >
      {/* Corner Brackets */}
      <span className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-accent-primary" />
      <span className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-accent-primary" />
      <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-accent-primary" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-accent-primary" />

      {/* Subtle Reticle Midpoint Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-accent-secondary/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-px w-2.5 -translate-y-1/2 bg-accent-secondary/50"
      />

      {/* Top-Left Stage Label */}
      <div className="pointer-events-none absolute top-3 left-3 flex h-11 items-center gap-2 rounded border border-blueprint-border bg-canvas/80 px-3 font-mono text-[10px] tracking-[0.12em] text-accent-secondary backdrop-blur-sm sm:h-10">
        <Move3d className="h-3.5 w-3.5 text-accent-primary" strokeWidth={1.5} />
        <span className="hidden sm:inline">
          {isFullscreen ? 'DIAGNOSTIC_VIEWPORT // FULLSCREEN' : sandbox.stageLabel}
        </span>
        <span className="sm:hidden">{isFullscreen ? 'FULLSCREEN' : 'CORE_INSPECTOR'}</span>
      </div>

      {/* Top-Right Viewport Controls (stop propagation so buttons never initiate orbit drag) */}
      <div
        className="absolute top-3 right-3 flex items-center gap-1.5"
        onPointerDown={(event) => event.stopPropagation()}
      >
        {!isTouchFirst && !isFullscreen && (
          <button
            type="button"
            aria-pressed={wheelZoomEnabled}
            onClick={onToggleWheelZoom}
            title="Toggle mouse wheel 3D zoom inside the viewport (turn off to scroll the page over the viewport)"
            className={`inline-flex h-11 items-center gap-1.5 rounded border px-3 font-mono text-[10px] font-medium tracking-[0.1em] backdrop-blur-sm transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10 ${
              wheelZoomEnabled
                ? 'border-accent-primary bg-accent-primary/20 text-accent-primary'
                : 'border-blueprint-border bg-canvas/80 text-ink-secondary hover:border-blueprint-active hover:text-ink-primary'
            }`}
          >
            {wheelZoomEnabled ? (
              <Lock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Unlock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{wheelZoomEnabled ? 'WHEEL ZOOM: ON' : 'WHEEL ZOOM: OFF'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onZoomStep(0.65)}
          aria-label="Zoom out 3D core"
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-blueprint-border bg-canvas/80 text-ink-secondary backdrop-blur-sm transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10 sm:w-10"
        >
          <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onZoomStep(-0.65)}
          aria-label="Zoom in 3D core"
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-blueprint-border bg-canvas/80 text-ink-secondary backdrop-blur-sm transition-colors duration-200 ease-mechanical hover:border-blueprint-active hover:text-accent-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10 sm:w-10"
        >
          <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        </button>

        {isFullscreen && onToggleControls && (
          <button
            type="button"
            aria-pressed={controlsVisible}
            aria-label={controlsVisible ? 'Hide diagnostic controls' : 'Show diagnostic controls'}
            title={controlsVisible ? 'Hide diagnostic controls' : 'Show diagnostic controls'}
            onClick={onToggleControls}
            className={`inline-flex h-11 items-center gap-1.5 rounded border px-3 font-mono text-[10px] font-medium tracking-[0.1em] backdrop-blur-sm transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-secondary sm:h-10 ${
              controlsVisible
                ? 'border-accent-secondary bg-accent-secondary/15 text-accent-secondary'
                : 'border-blueprint-border bg-canvas/80 text-ink-secondary hover:border-blueprint-active hover:text-ink-primary'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">CONTROLS</span>
          </button>
        )}

        <button
          type="button"
          aria-pressed={isFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen sandbox' : 'Enter fullscreen sandbox'}
          title={isFullscreen ? 'Exit fullscreen sandbox (Esc)' : 'Enter fullscreen sandbox'}
          onClick={onToggleFullscreen}
          className={`inline-flex h-11 items-center justify-center gap-1.5 rounded border px-3 font-mono text-[10px] font-semibold tracking-[0.1em] backdrop-blur-sm transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10 ${
            isFullscreen
              ? 'border-accent-primary bg-accent-primary/20 text-accent-primary hover:bg-accent-primary hover:text-canvas'
              : 'border-blueprint-border bg-canvas/80 text-ink-secondary hover:border-blueprint-active hover:text-accent-primary'
          }`}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>EXIT</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span className="hidden sm:inline">FULLSCREEN</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Telemetry Strip inside Stage Frame */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em]">
        <span className="rounded border border-blueprint-border/80 bg-canvas/80 px-2.5 py-1 text-ink-secondary backdrop-blur-sm">
          {dragHint}
        </span>
        <span className="rounded border border-blueprint-border/80 bg-canvas/80 px-2.5 py-1 text-accent-primary backdrop-blur-sm">
          TARGET // {activeMeshName}
        </span>
      </div>
    </div>
  );
}
