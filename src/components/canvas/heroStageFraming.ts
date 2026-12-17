import * as THREE from 'three';

export interface HeroStageFramingTarget {
  readonly active: boolean;
  readonly blend: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly objectScale: number;
}

const HERO_TRANSITION_END_PROGRESS = 0.14;
const CORE_VISUAL_WIDTH = 2.38;
const CORE_VISUAL_HEIGHT = 1.58;

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/**
 * Computes exact asymmetric frustum offset + uniform model scale so the Chapter 00
 * 3D wireframe sits centered inside HeroSection's `VIEWPORT // CORE_STAGE` reticle
 * across all desktop widths (1024px -> 2560px+) without overflowing into the Hero text
 * or colliding with header/footer HUD strips.
 */
export function computeHeroStageFraming(
  stageEl: HTMLElement | null,
  progress: number,
  fullWidth: number,
  fullHeight: number,
  cameraZ: number,
  fovDeg: number,
  isDesktop: boolean
): HeroStageFramingTarget {
  if (!isDesktop || !stageEl || fullWidth <= 0 || fullHeight <= 0 || progress >= HERO_TRANSITION_END_PROGRESS) {
    return {
      active: false,
      blend: 0,
      offsetX: 0,
      offsetY: 0,
      objectScale: 1,
    };
  }

  const rect = stageEl.getBoundingClientRect();
  if (rect.width < 80 || rect.height < 80) {
    return {
      active: false,
      blend: 0,
      offsetX: 0,
      offsetY: 0,
      objectScale: 1,
    };
  }

  const blend = 1 - smoothstep01(progress / HERO_TRANSITION_END_PROGRESS);
  const boxCenterX = rect.left + rect.width * 0.5;
  // Clamp vertical tracking so scrolling the Hero box upward never yanks the 3D core into the top bezel
  const rawCenterY = rect.top + rect.height * 0.5;
  const boxCenterY = Math.max(fullHeight * 0.44, Math.min(fullHeight * 0.62, rawCenterY));

  const offsetX = (fullWidth * 0.5 - boxCenterX) * blend;
  const offsetY = (fullHeight * 0.5 - boxCenterY) * blend;

  // Convert pixel box dimensions into world-space size at z = 0 for current cameraZ & fov
  const halfFovRad = THREE.MathUtils.degToRad(fovDeg * 0.5);
  const worldFullHeight = 2 * Math.max(1, cameraZ) * Math.tan(halfFovRad);
  const worldBoxHeight = worldFullHeight * (rect.height / fullHeight);
  const worldBoxWidth = worldFullHeight * (rect.width / fullHeight);

  const scaleForHeight = (worldBoxHeight * 0.8) / CORE_VISUAL_HEIGHT;
  const scaleForWidth = (worldBoxWidth * 0.84) / CORE_VISUAL_WIDTH;
  const fittedScale = Math.max(0.55, Math.min(1.05, Math.min(scaleForHeight, scaleForWidth)));
  const objectScale = THREE.MathUtils.lerp(1, fittedScale, blend);

  return {
    active: blend > 0.002,
    blend,
    offsetX,
    offsetY,
    objectScale,
  };
}
