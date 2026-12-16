---
trigger: always_on
description: Prevents generic AI-generated visual tropes, color slop, and cliché copywriting; locks styling to The Living Blueprint design system.
---

# Anti-AI-Slop Visual & Theme Rules

Every visual decision must follow `docs/DESIGN_SYSTEM.md` ("The Living Blueprint": industrial precision, SCADA/technical HUD clarity, restrained editorial contrast).

## 1. Banned Visual Patterns (Zero AI Slop)
Do NOT generate any of the following cliché patterns:
- **No Purple/Neon Slop:** Never use purple, violet, indigo-to-pink, or rainbow gradients (`from-purple-*`, `to-pink-*`, `via-fuchsia-*`).
- **No Floating Blur Blobs:** Never place oversized blurred neon orbs (`blur-3xl rounded-full bg-purple-500/30`) behind sections as fake visual depth. Depth comes from the 3-layer parallax grid (`L0`), the single 3D canvas (`L1`), and crisp cards (`L2`).
- **No Overused Glassmorphism Soup:** Do not slap translucent blurry cards with heavy drop shadows on every single element. Use restrained slate surfaces (`#1E293B` or `bg-slate-900/75`) with sharp `1px` structural borders (`rgba(148, 163, 184, 0.18)`).
- **No Emoji Decoration:** Never use emojis as bullet points, section headers, or button icons. Use `lucide-react` icons (consistent `1.5px` stroke) or technical monospace indices (`00 //`, `MOD-01`, `BUILD-01`).
- **No Cookie-Cutter Centered SaaS Layout:** Avoid stacking identical centered 3-column feature cards with centered headings across every section. Follow the asymmetric editorial pacing in `docs/PRD.md` (3D left / text right in Chapter 01, split around exploded core in Chapter 02, timeline left in Chapter 03).
- **No Bouncy Toy Motion:** Avoid rubbery spring overshoots, infinite bobbing badges, or gratuitous pulse rings everywhere. Use controlled mechanical easing (`power3.out`, `cubic-bezier(0.22, 1, 0.36, 1)`).

## 2. Strict Color & Typography Discipline
- **Color Budget:** Use ONLY the tokens defined in `docs/DESIGN_SYSTEM.md`:
  - Base & Surface: `#0F172A`, `#1E293B`, `#273549`
  - Primary Accent (Industrial Amber): `#F59E0B` — reserve for primary CTAs, active indicators, reticle brackets, and core highlights.
  - Secondary Accent (Blueprint Cyan): `#38BDF8` — reserve for wireframe states, technical grid annotations, and secondary tags.
  - Status Green: `#10B981` — strictly for availability dot and `Copied!` confirmation.
  - Text: `#F1F5F9` (primary) and `#94A3B8` (secondary).
- **Typography Hierarchy:**
  - `Inter` with `tabular-nums` for headings, body prose, dates, and metrics.
  - `JetBrains Mono` strictly for chapter indices, coordinates, HUD labels (`OPTICAL SCAN`), and tech stack chips.
- **Readability First:** Every text block overlapping or adjacent to the 3D canvas must maintain clear contrast on both desktop and mobile viewports.

## 3. Anti-Slop Copywriting
- Never invent hollow marketing clichés ("Passionate developer crafting seamless digital experiences", "Transforming ideas into reality", "Cutting-edge solutions").
- Keep fallback/placeholder text explicitly marked with `[TODO: ...]` or pull directly from `src/data/cvData.ts`.
