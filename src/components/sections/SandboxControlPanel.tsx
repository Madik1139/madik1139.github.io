import { Layers, RotateCcw, Scan, SlidersHorizontal } from 'lucide-react';
import type { SandboxData, SandboxHighlightLayer } from '../../data/cvData';

interface SandboxControlPanelProps {
  readonly sandbox: SandboxData;
  readonly explodePercent: number;
  readonly wireframe: boolean;
  readonly highlightedLayer: SandboxHighlightLayer;
  readonly reducedMotion: boolean;
  readonly onExplodeChange: (percent: number) => void;
  readonly onWireframeChange: (wireframe: boolean) => void;
  readonly onHighlightChange: (layer: SandboxHighlightLayer) => void;
  readonly onReset: () => void;
}

function getLayerActiveClasses(layer: SandboxHighlightLayer): string {
  if (layer === 'frontend' || layer === 'infra') {
    return 'border-accent-secondary bg-accent-secondary/15 text-accent-secondary';
  }
  return 'border-accent-primary bg-accent-primary/15 text-accent-primary';
}

export function SandboxControlPanel({
  sandbox,
  explodePercent,
  wireframe,
  highlightedLayer,
  reducedMotion,
  onExplodeChange,
  onWireframeChange,
  onHighlightChange,
  onReset,
}: SandboxControlPanelProps) {
  return (
    <div
      className="mt-4 rounded-lg border border-blueprint-border bg-surface/90 p-4 backdrop-blur-md sm:p-5"
      aria-label="ModularCore diagnostic controls"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        {/* 1. Explode Factor Slider (0% - 100%) */}
        <div className="lg:col-span-3">
          <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em]">
            <label
              htmlFor="sandbox-explode-slider"
              className="inline-flex items-center gap-1.5 text-ink-secondary"
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-accent-secondary"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{sandbox.explodeLabel}</span>
            </label>
            <span className="tabular-nums-strict font-semibold text-accent-primary">
              {explodePercent}%
            </span>
          </div>

          <div className="flex h-11 items-center rounded border border-blueprint-border bg-canvas/85 px-3">
            <input
              id="sandbox-explode-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={explodePercent}
              aria-valuetext={`${explodePercent} percent plate separation`}
              onChange={(event) => onExplodeChange(Number(event.target.value))}
              className="sandbox-range w-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #F59E0B 0%, #F59E0B ${explodePercent}%, rgba(148, 163, 184, 0.25) ${explodePercent}%, rgba(148, 163, 184, 0.25) 100%)`,
              }}
            />
          </div>
        </div>

        {/* 2. Shell Display Mode Toggle (WIREFRAME / SOLID) */}
        <div className="lg:col-span-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-ink-secondary">
            <span>{sandbox.modeLabel}</span>
            <span className="text-[10px] text-accent-secondary">Shell_Outer</span>
          </div>
          <div
            role="group"
            aria-label="Shell_Outer display mode"
            className="grid h-11 grid-cols-2 gap-1 rounded border border-blueprint-border bg-canvas/85 p-1"
          >
            <button
              type="button"
              aria-pressed={wireframe}
              onClick={() => onWireframeChange(true)}
              className={`inline-flex items-center justify-center gap-1.5 rounded px-2 font-mono text-[11px] font-medium tracking-[0.1em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-secondary ${
                wireframe
                  ? 'border border-accent-secondary bg-accent-secondary/15 text-accent-secondary'
                  : 'border border-transparent text-ink-secondary hover:bg-surface-elevated hover:text-ink-primary'
              }`}
            >
              <Scan className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>WIREFRAME</span>
            </button>
            <button
              type="button"
              aria-pressed={!wireframe}
              onClick={() => onWireframeChange(false)}
              className={`inline-flex items-center justify-center gap-1.5 rounded px-2 font-mono text-[11px] font-medium tracking-[0.1em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                !wireframe
                  ? 'border border-accent-primary bg-accent-primary/15 text-accent-primary'
                  : 'border border-transparent text-ink-secondary hover:bg-surface-elevated hover:text-ink-primary'
              }`}
            >
              <Layers className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>SOLID</span>
            </button>
          </div>
        </div>

        {/* 3. Layer Highlight Selector (ALL / FRONTEND / LOGIC / INFRA / CORE) */}
        <div className="lg:col-span-6">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-ink-secondary">
            <span>{sandbox.layerLabel}</span>
            <span className="text-[10px] text-accent-primary">
              {sandbox.layerOptions.find((item) => item.id === highlightedLayer)?.meshName ??
                'ModularCore_Root'}
            </span>
          </div>
          <div
            role="group"
            aria-label="Highlight ModularCore layer"
            className="grid grid-cols-3 gap-1.5 sm:flex sm:items-center"
          >
            {sandbox.layerOptions.map((option) => {
              const isSelected = highlightedLayer === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onHighlightChange(option.id)}
                  className={`min-h-[44px] flex-auto whitespace-nowrap rounded border px-3 py-2 font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary ${
                    isSelected
                      ? getLayerActiveClasses(option.id)
                      : 'border-blueprint-border bg-canvas/85 text-ink-secondary hover:border-blueprint-active hover:bg-surface-elevated hover:text-ink-primary'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Action & Telemetry Row */}
      <div className="mt-4 flex flex-col items-stretch justify-between gap-3 border-t border-blueprint-border pt-3.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.1em] text-ink-secondary">
          <span>
            MODE:{' '}
            <strong className="font-medium text-ink-primary">
              {wireframe ? 'WIREFRAME' : 'SOLID'}
            </strong>
          </span>
          <span className="tabular-nums-strict">
            SPLIT: <strong className="font-medium text-accent-primary">{explodePercent}%</strong>
          </span>
          {reducedMotion && (
            <span className="text-accent-secondary">{sandbox.reducedMotionNote}</span>
          )}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded border border-blueprint-active bg-canvas/90 px-4 py-2 font-mono text-xs font-semibold tracking-[0.1em] text-accent-primary transition-colors duration-200 ease-mechanical hover:bg-accent-primary hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>{sandbox.resetLabel}</span>
        </button>
      </div>
    </div>
  );
}
