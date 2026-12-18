export function BlueprintPortraitFallback() {
  return (
    <svg
      viewBox="0 0 800 1000"
      role="img"
      aria-label="Blueprint wireframe portrait placeholder"
      className="h-full w-full bg-[#0F172A]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="bp-minor-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgba(56, 189, 248, 0.12)"
            strokeWidth="1"
          />
        </pattern>
        <pattern id="bp-major-grid" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="url(#bp-minor-grid)" />
          <path
            d="M 160 0 L 0 0 0 160"
            fill="none"
            stroke="rgba(56, 189, 248, 0.24)"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>

      <rect width="800" height="1000" fill="url(#bp-major-grid)" />

      {/* Technical calibration frame */}
      <rect
        x="48"
        y="48"
        width="704"
        height="904"
        fill="none"
        stroke="rgba(56, 189, 248, 0.35)"
        strokeWidth="1.5"
        strokeDasharray="10 8"
      />

      {/* Crosshair axes */}
      <line x1="400" y1="72" x2="400" y2="928" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />
      <line x1="72" y1="420" x2="728" y2="420" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />

      {/* Wireframe head & shoulder blueprint geometry */}
      <g fill="none" stroke="#38BDF8" strokeWidth="2">
        <circle cx="400" cy="360" r="130" strokeOpacity="0.85" />
        <circle cx="400" cy="360" r="168" strokeOpacity="0.3" strokeDasharray="6 6" />
        <polygon points="400,208 518,360 400,512 282,360" strokeOpacity="0.55" />
        <path d="M 168 852 C 188 648 278 566 400 566 C 522 566 612 648 632 852" strokeOpacity="0.9" />
        <path
          d="M 224 852 C 244 696 308 624 400 624 C 492 624 556 696 576 852"
          strokeOpacity="0.45"
          strokeDasharray="8 6"
        />
        <line x1="336" y1="480" x2="336" y2="574" strokeOpacity="0.65" />
        <line x1="464" y1="480" x2="464" y2="574" strokeOpacity="0.65" />
      </g>

      {/* Node markers */}
      <g fill="#38BDF8">
        <circle cx="400" cy="230" r="4" />
        <circle cx="400" cy="490" r="4" />
        <circle cx="270" cy="360" r="4" />
        <circle cx="530" cy="360" r="4" />
        <circle cx="400" cy="566" r="5" fill="#38BDF8" />
      </g>

      {/* Monospace blueprint annotations */}
      <g fill="#38BDF8" fontFamily="'JetBrains Mono', monospace" fontSize="20" letterSpacing="3">
        <text x="72" y="96">LAYER_01 // WIREFRAME_BLUEPRINT</text>
        <text x="72" y="128" fill="rgba(148, 163, 184, 0.78)" fontSize="16">
          SPEC: 800x1000 [4:5] • HOVER OR DRAG TO SCAN
        </text>
      </g>
    </svg>
  );
}

export function RealPortraitFallback() {
  return (
    <svg
      viewBox="0 0 800 1000"
      role="img"
      aria-label="Live optical portrait placeholder"
      className="h-full w-full bg-[#1E293B]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="real-studio-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="55%" stopColor="#273549" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="real-silhouette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#273549" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="800" height="1000" fill="url(#real-studio-bg)" />

      {/* Subtle architectural bands */}
      <rect x="48" y="48" width="704" height="904" fill="none" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="2" />
      <line x1="48" y1="168" x2="752" y2="168" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1" />

      {/* Solid portrait silhouette with blueprint cyan rim */}
      <circle cx="400" cy="360" r="134" fill="url(#real-silhouette)" stroke="#38BDF8" strokeWidth="3.5" />
      <path
        d="M 168 852 C 188 648 278 566 400 566 C 522 566 612 648 632 852 Z"
        fill="url(#real-silhouette)"
        stroke="#38BDF8"
        strokeWidth="3.5"
      />

      {/* Precision visor accent */}
      <rect
        x="318"
        y="336"
        width="164"
        height="34"
        rx="4"
        fill="rgba(56, 189, 248, 0.16)"
        stroke="#38BDF8"
        strokeWidth="2"
      />
      <circle cx="400" cy="566" r="7" fill="#10B981" />

      {/* Live state annotations */}
      <g fontFamily="'JetBrains Mono', monospace" letterSpacing="3">
        <text x="72" y="96" fill="#38BDF8" fontSize="20">
          LAYER_02 // LIVE_OPTICAL_FEED
        </text>
        <text x="72" y="128" fill="#94A3B8" fontSize="16">
          OPTICAL_FEED // PLACEHOLDER (800x1000)
        </text>
      </g>
    </svg>
  );
}
