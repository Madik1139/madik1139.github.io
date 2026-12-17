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
      className="mt-3 rounded-lg border border-blueprint-border bg-surface/90 p-3.5 backdrop-blur-md sm:p-4"
      aria-label="ModularCore diagnostic controls"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(140px,1fr)_minmax(216px,1.35fr)_minmax(344px,2.3fr)_auto] lg:items-end">
        {/* 1. Explode Factor Slider (0% - 100%) */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em]">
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

          <div className="flex h-11 items-center rounded border border-blueprint-border bg-canvas/85 px-3 sm:h-10">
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
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-ink-secondary">
            <span>{sandbox.modeLabel}</span>
            <span className="text-[10px] text-accent-secondary">Shell_Outer</span>
          </div>
          <div
            role="group"
            aria-label="Shell_Outer display mode"
            className="grid grid-cols-2 gap-1.5"
          >
            <button
              type="button"
              aria-pressed={wireframe}
              onClick={() => onWireframeChange(true)}
              className={`inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded border px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-secondary sm:h-10 ${
                wireframe
                  ? 'border-accent-secondary bg-accent-secondary/15 text-accent-secondary'
                  : 'border-blueprint-border bg-canvas/85 text-ink-secondary hover:border-blueprint-active hover:bg-surface-elevated hover:text-ink-primary'
              }`}
            >
              <Scan className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>WIREFRAME</span>
            </button>
            <button
              type="button"
              aria-pressed={!wireframe}
              onClick={() => onWireframeChange(false)}
              className={`inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded border px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10 ${
                !wireframe
                  ? 'border-accent-primary bg-accent-primary/15 text-accent-primary'
                  : 'border-blueprint-border bg-canvas/85 text-ink-secondary hover:border-blueprint-active hover:bg-surface-elevated hover:text-ink-primary'
              }`}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>SOLID</span>
            </button>
          </div>
        </div>

        {/* 3. Layer Highlight Selector (ALL / FRONTEND / LOGIC / INFRA / CORE) */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-ink-secondary">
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
                  className={`inline-flex h-11 flex-auto items-center justify-center whitespace-nowrap rounded border px-2.5 font-mono text-[11px] font-medium tracking-[0.08em] transition-colors duration-200 ease-mechanical focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-primary sm:h-10 ${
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

        {/* 4. Inline Reset Control (aligned on the same baseline to maximize viewport height) */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div
            aria-hidden="true"
            className="mb-1.5 hidden font-mono text-[11px] tracking-[0.12em] text-ink-secondary lg:block"
          >
            ORIENTATION
          </div>
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset camera orientation, pan, zoom, and diagnostic controls"
            title="Reset camera orientation, pan, zoom, and diagnostic controls"
            className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded border border-blueprint-active bg-canvas/90 px-3.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-accent-primary transition-colors duration-200 ease-mechanical hover:bg-accent-primary hover:text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:h-10 lg:w-auto"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{sandbox.resetLabel}</span>
          </button>
        </div>
      </div>

      {reducedMotion && (
        <p className="mt-2.5 border-t border-blueprint-border pt-2 font-mono text-[10px] tracking-[0.1em] text-accent-secondary">
          {sandbox.reducedMotionNote}
        </p>
      )}
    </div>
  );
}
