export function ViewportFrame() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30">
      {/* Outer canvas bezel masks so scrolling L1 3D & L2 content clips cleanly at the frame edge */}
      <div className="absolute inset-x-0 top-0 h-[7.5rem] bg-canvas lg:h-20" />
      <div className="absolute inset-x-0 bottom-0 h-4 bg-canvas" />
      <div className="absolute inset-y-0 left-0 w-2 bg-canvas sm:w-3 lg:w-6" />
      <div className="absolute inset-y-0 right-0 w-2 bg-canvas sm:w-3 lg:w-6" />

      {/* Perimeter technical frame hairline */}
      <div className="absolute inset-x-2 top-[7.5rem] bottom-4 border border-blueprint-border/60 sm:inset-x-3 lg:inset-x-6 lg:top-20" />
    </div>
  );
}
