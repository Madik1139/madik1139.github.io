---
name: blueprint-audit
description: Audits the Web CV codebase for Clean Architecture violations, AI visual/code slop, WebGL performance regressions, and GitHub Pages path bugs. Run at the end of each implementation phase or before deployment.
---

# Blueprint Phase Audit Skill

Perform a read-only audit first, report findings grouped by severity (`Critical`, `Warning`, `Suggestion`), and wait for confirmation before applying fixes unless the user asks to fix immediately.

## Audit Checklist

### 1. Anti-AI-Slop Visual & Copy Check
- Search `src/` for banned color classes (`purple-`, `pink-`, `fuchsia-`, `violet-`, `indigo-`) and oversized ambient blur orbs (`blur-3xl`).
- Verify no emojis appear in UI headings, labels, or buttons.
- Confirm `Inter` (`tabular-nums`) and `JetBrains Mono` are applied consistently per `docs/DESIGN_SYSTEM.md`.
- Check that no unrequested marketing cliché copy replaced `cvData.ts` fields.

### 2. Clean Architecture & Clean Code Check
- Verify `src/data/cvData.ts` has zero React, DOM, GSAP, or Three.js imports.
- Verify `src/components/canvas/` does not import DOM section components.
- Check for any `any` types, `@ts-ignore`, dead files, or `useState` calls updated inside `scroll` / `mousemove` / `useFrame` handlers.
- Confirm every GSAP `ScrollTrigger`, Lenis instance, and `requestAnimationFrame` has explicit unmount cleanup.

### 3. 3D, Parallax & Mobile Resilience Check
- Confirm only ONE `<Canvas>` exists across the entire app (Phase 3+).
- Verify `ModularCore` preserves all 5 required mesh group names: `Shell_Outer`, `Layer_Frontend`, `Layer_Logic`, `Layer_Infra`, `Core_Signal`.
- Check `PhotoRevealLens` supports desktop `mousemove` via `requestAnimationFrame` AND mobile `touchmove` plus explicit `Blueprint / Real` toggle.
- Check `prefers-reduced-motion` handling and mobile `< 768px` layout (no pinned horizontal scroll trap, no horizontal overflow).

### 4. GitHub Pages Production Readiness
- Verify `vite.config.ts` sets `base` accurately for the target repository URL.
- Scan for hardcoded `/assets/...` or `/models/...` paths missing `import.meta.env.BASE_URL`.
- Confirm `npx tsc --noEmit` and `npm run build` pass without errors.

## Output Format
Produce a concise report containing:
1. **Verdict:** Ready for Next Phase / Needs Fixes
2. **Findings by Severity:** File path, line or component name, issue, and concrete fix.
3. **Verification Commands Run:** Result of `tsc --noEmit` and `npm run build`.
