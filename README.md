# The Living Blueprint — Interactive 3D Web CV

Interactive 6-chapter scrollytelling Web CV built with React, TypeScript, Tailwind CSS, GSAP, Lenis, and React Three Fiber. Hosted statically on GitHub Pages at [https://madik1139.github.io/](https://madik1139.github.io/).

## Highlights
- **Single Persistent 3D Canvas (`ModularCore`):** Transitions smoothly from CAD wireframe (Chapter `00`) -> matte slate solid (`01`) -> exploded stack inspection (`02`) -> orbital career timeline (`03`) -> project-accented showcase (`04`) -> full live `Core_Signal` production glow (`05`).
- **Interactive UI Modules:** Cursor & touch-friendly `PhotoRevealLens` (`BLUEPRINT` / `REAL`), pinned horizontal project showcase on desktop (vertical stack on mobile), accessible `ProjectModal`, expandable career logs with dynamic scroll progress, and one-click email copy.
- **Zero-404 Asset Manifest:** Optional static assets in `public/` are detected at build/dev time via `virtual:public-assets`, falling back cleanly to SVG schematics and procedural 3D geometry when assets are not yet added.
- **Accessibility & Resilience:** Respects `prefers-reduced-motion: reduce`, provides `WebGLErrorBoundary` + `StaticBlueprintFallback`, and keeps all CV copy in semantic HTML.

## Tech Stack
- **Core:** Vite 6, React 18, TypeScript (Strict Mode), Tailwind CSS 3
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`), Lenis
- **Icons & Deployment:** `lucide-react`, GitHub Actions -> GitHub Pages (`base: '/'`)

## Local Development
```bash
npm install
npm run dev        # Start local dev server
npm run typecheck  # Run tsc --noEmit
npm run build      # Typecheck + production bundle into dist/
npm run preview    # Preview production bundle locally
```

## Populating Personal Data & Assets
1. Update all `[TODO: ...]` entries in `src/data/cvData.ts` (profile, skills, experiences, projects, and contact links).
2. Add optional static assets inside `public/` (paths are auto-prefixed with `import.meta.env.BASE_URL`):
   - `public/assets/cv-resume.pdf` — enables the **Download PDF** buttons in `TopBar` and `HeroSection`
   - `public/assets/photo-real.webp` & `public/assets/photo-blueprint.webp` (`800x1000` portrait)
   - `public/assets/projects/project-01.webp` .. `project-03.webp` (`16:10`)
   - `public/models/modular-core.glb` — optional Draco-compressed Blender model preserving the 5-node contract (`Shell_Outer`, `Layer_Frontend`, `Layer_Logic`, `Layer_Infra`, `Core_Signal`)

## Project Documentation
- `docs/PRD.md` — Product scope, 6-chapter flow, and acceptance criteria
- `docs/DESIGN_SYSTEM.md` — Color tokens, typography, z-index contract, and motion language
- `docs/ARCHITECTURE.md` — Directory layout, scroll-to-3D bridge, and keyframe matrix
- `docs/IMPLEMENTATION_PLAN.md` — Phased execution log and remaining launch checklist
