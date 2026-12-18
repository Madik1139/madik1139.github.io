/**
 * Subtle static technical blueprint schematic rendered in L1 (`z-10`)
 * when WebGL is unavailable, disabled, or encounters a context error.
 * Zero Three.js dependencies; strictly adheres to DESIGN_SYSTEM.md tokens.
 */
export function StaticBlueprintFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden opacity-45 md:opacity-60"
    >
      <svg
        viewBox="0 0 640 640"
        className="h-[min(78vw,520px)] w-[min(78vw,520px)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Calibration outer circles & axes */}
        <circle
          cx="320"
          cy="320"
          r="256"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="320"
          cy="320"
          r="204"
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="1"
        />
        <line
          x1="44"
          y1="320"
          x2="596"
          y2="320"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1"
        />
        <line
          x1="320"
          y1="44"
          x2="320"
          y2="596"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1"
        />

        {/* Shell_Outer isometric wireframe */}
        <g stroke="#38BDF8" strokeWidth="1.25" strokeOpacity="0.65">
          <polygon points="320,126 488,223 488,417 320,514 152,417 152,223" />
          <line x1="320" y1="126" x2="320" y2="320" strokeOpacity="0.35" strokeDasharray="4 4" />
          <line x1="152" y1="223" x2="320" y2="320" strokeOpacity="0.45" />
          <line x1="488" y1="223" x2="320" y2="320" strokeOpacity="0.45" />
          <line x1="320" y1="320" x2="320" y2="514" strokeOpacity="0.55" />
        </g>

        {/* Layer_Infra (bottom foundation plate) */}
        <polygon
          points="320,342 444,414 320,486 196,414"
          fill="#0F172A"
          fillOpacity="0.65"
          stroke="#94A3B8"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />

        {/* Layer_Logic (middle circuit plate) */}
        <polygon
          points="320,256 444,328 320,400 196,328"
          fill="#1E293B"
          fillOpacity="0.72"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />

        {/* Layer_Frontend (top interface plate) */}
        <polygon
          points="320,170 444,242 320,314 196,242"
          fill="#1E293B"
          fillOpacity="0.68"
          stroke="#38BDF8"
          strokeOpacity="0.75"
          strokeWidth="1.25"
        />

        {/* Core_Signal (central amber octahedron schematic) */}
        <g>
          <polygon
            points="320,274 362,320 320,366 278,320"
            fill="#F59E0B"
            fillOpacity="0.22"
            stroke="#F59E0B"
            strokeWidth="1.75"
          />
          <line x1="320" y1="274" x2="320" y2="366" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="278" y1="320" x2="362" y2="320" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="320" cy="320" r="4" fill="#F59E0B" />
        </g>

        {/* Technical node coordinates */}
        <g
          fill="rgba(148, 163, 184, 0.55)"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="10"
          letterSpacing="1.6"
        >
          <text x="456" y="218">SHELL_OUTER</text>
          <text x="456" y="246" fill="rgba(56, 189, 248, 0.78)">LAYER_FRONTEND</text>
          <text x="456" y="332" fill="rgba(56, 189, 248, 0.85)">ASSEMBLY_CORE</text>
          <text x="456" y="420">LAYER_INFRA</text>
        </g>
      </svg>
    </div>
  );
}
