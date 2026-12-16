export function BlueprintGridBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      {/* Minor 32px technical coordinate grid */}
      <div className="blueprint-grid-minor absolute inset-0 opacity-90" />

      {/* Major 160px blueprint grid */}
      <div className="blueprint-grid-major absolute inset-0 opacity-75" />

      {/* Subtle radial vignette to preserve center focus without neon blobs */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 0%, rgba(15, 23, 42, 0.55) 75%, rgba(15, 23, 42, 0.92) 100%)',
        }}
      />

      {/* Perimeter technical frame hairlines */}
      <div className="absolute inset-x-4 top-20 bottom-6 border border-blueprint-border/50 sm:inset-x-6 lg:inset-x-10" />

      {/* Corner calibration markers */}
      <div className="absolute left-6 bottom-8 hidden font-mono text-[11px] tracking-[0.18em] text-ink-secondary/45 sm:block lg:left-12">
        SYS // LIVING_BLUEPRINT_V1
      </div>
      <div className="absolute right-6 bottom-8 hidden font-mono text-[11px] tracking-[0.18em] text-ink-secondary/45 sm:block lg:right-12">
        GRID: 32PX / 160PX
      </div>
    </div>
  );
}
