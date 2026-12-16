---
trigger: always_on
description: Controls anti-code-slop habits, spec-first phased execution, and mandatory verification before finishing a task.
---

# Execution & Anti-Code-Slop Guardrails

## 1. Anti-Code-Slop Discipline
- **No Truncated Code:** Never leave placeholder comments like `// ... rest of component`, `// implement later`, or half-wired handlers in finished phase deliverables.
- **No Speculative Bloat:** Do not install extra npm packages, state libraries (Redux, Zustand), or animation frameworks beyond `docs/ARCHITECTURE.md` unless explicitly approved by the user.
- **No Dead Code:** Remove unused imports, unused props, temporary `console.log` statements, and commented-out experimental blocks before concluding a task.
- **Avoid Over-Abstraction:** Do not create single-use factories, unnecessary context providers, or wrapper components that add indirection without clarity.

## 2. Phased Spec-First Workflow
- Read `docs/PRD.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, and `docs/IMPLEMENTATION_PLAN.md` before modifying code.
- Execute ONLY the phase requested by the user. Do not jump ahead to Phase 3 or Phase 4 while executing Phase 1.
- Preserve the exact 5-mesh naming contract (`Shell_Outer`, `Layer_Frontend`, `Layer_Logic`, `Layer_Infra`, `Core_Signal`) so the procedural 3D model swaps cleanly with the final `.glb`.

## 3. Mandatory Verification Gate
Before reporting any phase as complete:
1. Run `npx tsc --noEmit` and resolve all TypeScript errors.
2. Run `npm run build` and verify the production bundle compiles cleanly.
3. Verify desktop (`1440px`) and mobile (`390px`) layouts have no horizontal overflow and respect `prefers-reduced-motion`.
4. Report concisely what was built, verified, and any remaining `[TODO]` placeholders or caveats.
