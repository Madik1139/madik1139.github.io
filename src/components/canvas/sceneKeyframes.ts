export interface SceneKeyframe {
  readonly progress: number;
  readonly cameraPos: readonly [number, number, number];
  readonly objectOffsetX: number;
  readonly objectOffsetY: number;
  readonly explodeFactor: number; // 0.0 -> 1.0 vertical layer separation + shroud clearance
  readonly wireframeBlend: number; // 1.0 (wireframe) -> 0.0 (matte solid)
  readonly cadDetailBlend: number; // 0.0 (macro wireframe) -> 1.0 (multi-tone detailed CAD)
  readonly coreEmissive: number; // 0.35 -> 2.2
  readonly baseRotationY: number;
  readonly baseRotationX: number;
  readonly sceneDim: number; // 1.0 full presence -> 0.58 dimmed during Projects
}

export interface InterpolatedSceneState {
  cameraX: number;
  cameraY: number;
  cameraZ: number;
  objectOffsetX: number;
  objectOffsetY: number;
  explodeFactor: number;
  wireframeBlend: number;
  cadDetailBlend: number;
  coreEmissive: number;
  baseRotationY: number;
  baseRotationX: number;
  sceneDim: number;
  objectScale: number;
  projectAccentWeight: number; // 0..1 blend weight for Chapter 04 accent color
}

/**
 * Keyframe matrix matching docs/ARCHITECTURE.md Section 3.3.
 */
export const SCENE_KEYFRAMES: readonly SceneKeyframe[] = [
  {
    // 00 Overview: Partially separated Macro CAD blueprint framed inside right CORE_STAGE reticle on desktop
    progress: 0.0,
    cameraPos: [-0.2, 0.32, 6.6],
    objectOffsetX: 1.45,
    objectOffsetY: 0.04,
    explodeFactor: 0.32,
    wireframeBlend: 1.0,
    cadDetailBlend: 0.0,
    coreEmissive: 0.4,
    baseRotationY: 0.38,
    baseRotationX: 0.16,
    sceneDim: 1.0,
  },
  {
    // 01 About: Shifted left, progressively expanding Detailed Multi-Tone CAD schematic (still 100% wireframe)
    progress: 0.22,
    cameraPos: [0.8, 0.22, 5.15],
    objectOffsetX: -1.3,
    objectOffsetY: 0.0,
    explodeFactor: 0.62,
    wireframeBlend: 1.0,
    cadDetailBlend: 1.0,
    coreEmissive: 0.65,
    baseRotationY: 0.95,
    baseRotationX: 0.12,
    sceneDim: 1.0,
  },
  {
    // 02 Skills: Centered, pulled back slightly, 100% Matte Dark Solid + peak exploded inspection
    progress: 0.42,
    cameraPos: [0, 0.72, 6.5],
    objectOffsetX: 0.0,
    objectOffsetY: -0.26,
    explodeFactor: 1.0,
    wireframeBlend: 0.0,
    cadDetailBlend: 1.0,
    coreEmissive: 1.0,
    baseRotationY: 1.75,
    baseRotationX: 0.22,
    sceneDim: 1.0,
  },
  {
    // 03 Experience: Progressive assembly phase (plates converging halfway) while remaining 100% solid
    progress: 0.62,
    cameraPos: [-0.9, 0.3, 5.3],
    objectOffsetX: 1.3,
    objectOffsetY: 0.0,
    explodeFactor: 0.42,
    wireframeBlend: 0.0,
    cadDetailBlend: 1.0,
    coreEmissive: 1.15,
    baseRotationY: 3.1,
    baseRotationX: 0.14,
    sceneDim: 1.0,
  },
  {
    // 04 Projects: Fully assembled & locked monolith, recessed and dimmed via canvas opacity
    progress: 0.82,
    cameraPos: [0, -0.2, 7.2],
    objectOffsetX: 0.0,
    objectOffsetY: 0.15,
    explodeFactor: 0.0,
    wireframeBlend: 0.0,
    cadDetailBlend: 1.0,
    coreEmissive: 0.75,
    baseRotationY: 4.35,
    baseRotationX: 0.08,
    sceneDim: 0.58,
  },
  {
    // 05 Contact (OPEN SIGNAL): Locked production monolith elevated cleanly above the Contact card
    progress: 0.94,
    cameraPos: [0, 0.55, 5.75],
    objectOffsetX: 0.0,
    objectOffsetY: 0.62,
    explodeFactor: 0.0,
    wireframeBlend: 0.0,
    cadDetailBlend: 1.0,
    coreEmissive: 2.2,
    baseRotationY: 5.82,
    baseRotationX: 0.12,
    sceneDim: 1.0,
  },
  {
    // 06 3D Lab: Centered architectural pose framed inside the Diagnostic Sandbox viewport box
    progress: 1.0,
    cameraPos: [2.4, 1.3, 6.3],
    objectOffsetX: 0.0,
    objectOffsetY: 0.0,
    explodeFactor: 0.35,
    wireframeBlend: 0.0,
    cadDetailBlend: 1.0,
    coreEmissive: 1.45,
    baseRotationY: Math.PI * 2,
    baseRotationX: 0.0,
    sceneDim: 1.0,
  },
];

export function createInterpolatedSceneState(): InterpolatedSceneState {
  return {
    cameraX: 0,
    cameraY: 0.4,
    cameraZ: 5.2,
    objectOffsetX: 0,
    objectOffsetY: 0,
    explodeFactor: 0,
    wireframeBlend: 1,
    cadDetailBlend: 0,
    coreEmissive: 0.35,
    baseRotationY: 0.38,
    baseRotationX: 0.16,
    sceneDim: 1,
    objectScale: 1,
    projectAccentWeight: 0,
  };
}

/**
 * Composed static pose used when `prefers-reduced-motion: reduce` is active.
 * Freezes scroll-driven camera motion and exploded-view transitions into a
 * calm, high-contrast architectural silhouette behind the CV text.
 */
export type ViewportTier = 'mobile' | 'tablet' | 'desktop';

export interface SandboxCameraPose {
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly objectScale: number;
  readonly minDistance: number;
  readonly maxDistance: number;
}

export function getSandboxCameraPose(viewport: ViewportTier): SandboxCameraPose {
  if (viewport === 'mobile') {
    return {
      position: [2.3, 1.35, 7.6],
      target: [0, 0, 0],
      objectScale: 0.52,
      minDistance: 4.2,
      maxDistance: 12.0,
    };
  }
  if (viewport === 'tablet') {
    return {
      position: [2.35, 1.3, 6.9],
      target: [0, 0, 0],
      objectScale: 0.66,
      minDistance: 3.8,
      maxDistance: 11.5,
    };
  }
  return {
    position: [2.4, 1.3, 6.3],
    target: [0, 0, 0],
    objectScale: 0.78,
    minDistance: 3.4,
    maxDistance: 11.5,
  };
}

/**
 * Deterministic diagnostic pose used while the visitor is inside Chapter 06
 * (`06 // SYSTEM DIAGNOSTIC SANDBOX`). Keeps the object centered on its own
 * pivot `(0, targetY, 0)` so 360° OrbitControls never swing the core off-frame.
 */
export function getSandboxSceneState(
  viewport: ViewportTier,
  explodeFactor: number,
  wireframe: boolean,
  out: InterpolatedSceneState = createInterpolatedSceneState()
): InterpolatedSceneState {
  const pose = getSandboxCameraPose(viewport);
  out.cameraX = pose.position[0];
  out.cameraY = pose.position[1];
  out.cameraZ = pose.position[2];
  out.objectOffsetX = 0;
  out.objectOffsetY = pose.target[1];
  out.explodeFactor = Math.max(0, Math.min(1, explodeFactor));
  out.wireframeBlend = wireframe ? 1.0 : 0.0;
  out.cadDetailBlend = 1.0;
  out.coreEmissive = 1.45;
  out.baseRotationY = Math.PI * 2;
  out.baseRotationX = 0;
  out.sceneDim = 1.0;
  out.objectScale = pose.objectScale;
  out.projectAccentWeight = 0;
  return out;
}

export function getStaticReducedMotionState(
  viewport: ViewportTier,
  out: InterpolatedSceneState = createInterpolatedSceneState()
): InterpolatedSceneState {
  const isCompact = viewport !== 'desktop';
  const isMobile = viewport === 'mobile';
  out.cameraX = 0;
  out.cameraY = isMobile ? 0.25 : viewport === 'tablet' ? 0.28 : 0.35;
  out.cameraZ = isMobile ? 7.0 : viewport === 'tablet' ? 6.6 : 5.4;
  out.objectOffsetX = 0;
  out.objectOffsetY = isCompact ? 0.08 : 0;
  out.explodeFactor = 0.08;
  out.wireframeBlend = 0.0;
  out.cadDetailBlend = 1.0;
  out.coreEmissive = 1.15;
  out.baseRotationY = 0.58;
  out.baseRotationX = 0.18;
  out.sceneDim = isMobile ? 0.54 : viewport === 'tablet' ? 0.62 : 0.85;
  out.objectScale = isMobile ? 0.56 : viewport === 'tablet' ? 0.72 : 1.0;
  out.projectAccentWeight = 0;
  return out;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/**
 * Computes a smooth bell weight (0..1) around Chapter 04 (progress ~0.70..0.93)
 * so the 3D core accent lighting blends seamlessly toward activeProjectAccent.
 */
function computeProjectAccentWeight(progress: number): number {
  if (progress <= 0.68 || progress >= 0.94) return 0;
  if (progress < 0.78) return smoothstep((progress - 0.68) / 0.1);
  if (progress > 0.87) return 1 - smoothstep((progress - 0.87) / 0.07);
  return 1;
}

/**
 * Pure keyframe interpolation written into a reusable output object to avoid
 * per-frame garbage collection inside R3F useFrame.
 */
export function interpolateKeyframes(
  rawProgress: number,
  viewport: ViewportTier,
  out: InterpolatedSceneState = createInterpolatedSceneState()
): InterpolatedSceneState {
  const progress = Math.max(0, Math.min(1, rawProgress));
  const lastIndex = SCENE_KEYFRAMES.length - 1;
  const first = SCENE_KEYFRAMES[0];
  const last = SCENE_KEYFRAMES[lastIndex];

  if (!first || !last) return out;

  let startFrame: SceneKeyframe = first;
  let endFrame: SceneKeyframe = last;

  for (let i = 0; i < lastIndex; i++) {
    const current = SCENE_KEYFRAMES[i];
    const next = SCENE_KEYFRAMES[i + 1];
    if (!current || !next) continue;

    if (progress >= current.progress && progress <= next.progress) {
      startFrame = current;
      endFrame = next;
      break;
    }
  }

  const span = endFrame.progress - startFrame.progress;
  const localT = span > 0 ? smoothstep((progress - startFrame.progress) / span) : 0;

  const camX = lerp(startFrame.cameraPos[0], endFrame.cameraPos[0], localT);
  const camY = lerp(startFrame.cameraPos[1], endFrame.cameraPos[1], localT);
  const camZ = lerp(startFrame.cameraPos[2], endFrame.cameraPos[2], localT);

  const offsetX = lerp(startFrame.objectOffsetX, endFrame.objectOffsetX, localT);
  const offsetY = lerp(startFrame.objectOffsetY, endFrame.objectOffsetY, localT);

  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';
  const isCompact = viewport !== 'desktop';

  out.cameraX = isCompact ? 0 : camX;
  out.cameraY = isMobile ? camY * 0.65 : isTablet ? camY * 0.72 : camY;
  out.cameraZ = isMobile ? camZ + 1.9 : isTablet ? camZ + 1.5 : camZ;

  out.objectOffsetX = isCompact ? 0 : offsetX;
  out.objectOffsetY = isMobile ? offsetY + 0.1 : isTablet ? offsetY + 0.08 : offsetY;
  out.explodeFactor = lerp(startFrame.explodeFactor, endFrame.explodeFactor, localT);
  out.wireframeBlend = lerp(startFrame.wireframeBlend, endFrame.wireframeBlend, localT);
  out.cadDetailBlend = lerp(startFrame.cadDetailBlend, endFrame.cadDetailBlend, localT);
  out.coreEmissive = lerp(startFrame.coreEmissive, endFrame.coreEmissive, localT);
  out.baseRotationY = lerp(startFrame.baseRotationY, endFrame.baseRotationY, localT);
  out.baseRotationX = lerp(startFrame.baseRotationX, endFrame.baseRotationX, localT);
  const mobileDimMultiplier = 0.54 + out.wireframeBlend * 0.18;
  out.sceneDim = isMobile
    ? lerp(startFrame.sceneDim, endFrame.sceneDim, localT) * mobileDimMultiplier
    : isTablet
      ? lerp(startFrame.sceneDim, endFrame.sceneDim, localT) * 0.62
      : lerp(startFrame.sceneDim, endFrame.sceneDim, localT);
  const baseScale = isMobile ? 0.56 : isTablet ? 0.72 : 1.0;
  const sandboxScale = getSandboxCameraPose(viewport).objectScale;
  const sandboxApproachT = progress > 0.94 ? smoothstep((progress - 0.94) / 0.06) : 0;
  out.objectScale = lerp(baseScale, sandboxScale, sandboxApproachT);
  out.projectAccentWeight = computeProjectAccentWeight(progress);

  return out;
}
