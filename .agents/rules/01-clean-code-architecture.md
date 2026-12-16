---
trigger: always_on
description: Enforces Clean Code, strict TypeScript, Clean Architecture boundaries, and 60fps R3F/GSAP hygiene.
---

# Clean Code & Clean Architecture Rules

## 1. Architectural Layer Boundaries
Follow strict unidirectional dependencies matching `docs/ARCHITECTURE.md`:

- **`src/data/` (Domain Data Layer):** Pure TypeScript types and static CV content only. Must NOT import React, DOM APIs, GSAP, or Three.js.
- **`src/state/` (Ephemeral Runtime Store):** Lightweight mutable state (`scrollStore.ts`) for high-frequency values (scroll progress, pointer coordinates, active 3D highlight). Must NOT import React UI components.
- **`src/hooks/` (Orchestration Layer):** Side-effect hooks (`useSmoothScroll`, `useReducedMotion`). Must encapsulate setup and full teardown/cleanup.
- **`src/components/canvas/` (3D Rendering Layer):** Pure R3F/Three.js scene, camera rig, and keyframe interpolation. Reads from `scrollStore` inside `useFrame`. Must NOT import DOM section components or CSS layout classes.
- **`src/components/sections/`, `hud/`, `interactive/` (Presentation Layer):** Render semantic HTML/Tailwind UI driven by `cvData.ts`. Trigger 3D interactions only by mutating `scrollStore` or dispatching discrete callbacks.

## 2. Clean Code & TypeScript Standards
- **Strict Typing:** Never use `any`, implicit `any`, or `@ts-ignore`. Prefer discriminated unions, `readonly` data structures, and explicit prop interfaces.
- **Single Responsibility:** Keep components cohesive and focused. If a component exceeds roughly 180 lines or mixes animation math with heavy JSX markup, extract pure math helpers (e.g., `sceneKeyframes.ts`) or child components.
- **Readable Naming:** Use clear domain names (`PhotoRevealLens`, `ModularCore`, `interpolateKeyframes`). Avoid vague names like `Manager`, `Helper`, `Utils`, or `Wrapper` unless strictly justified.
- **No Prop Drilling of High-Frequency State:** Never store continuous `scrollY`, scroll progress (`0..1`), or `mousemove` coordinates inside React `useState`. Update DOM transforms via `requestAnimationFrame` + CSS custom properties, and update 3D state via `scrollStore` + `useFrame`.

## 3. Resource Lifecycle & WebGL Hygiene
- **Single Canvas Rule:** Maintain exactly one persistent `<Canvas>` mounted in `SceneCanvas.tsx`.
- **Mandatory Cleanup:**
  - Wrap GSAP animations in `gsap.context()` or `gsap.matchMedia()` and call `.revert()` on unmount.
  - Cancel `requestAnimationFrame`, Lenis instances, and `window`/`pointer` event listeners inside `useEffect` cleanup functions.
  - Dispose manually created Three.js geometries or materials if instantiated outside R3F declarative JSX.
- **Static Asset Paths:** Prefix every `public/` asset URL (images, PDF, `.glb`) with `import.meta.env.BASE_URL` so GitHub Pages sub-path deployments resolve cleanly.
