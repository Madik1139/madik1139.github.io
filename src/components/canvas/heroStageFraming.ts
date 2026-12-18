import * as THREE from 'three';

export interface HeroStageFramingTarget {
  readonly active: boolean;
  readonly blend: number;
  readonly offsetX: number;
  readonly offsetY: number;
  readonly objectScale: number;
}

const DESKTOP_TRANSITION_END_PROGRESS = 0.14;
const COMPACT_TRANSITION_END_PROGRESS = 0.16;
const CORE_VISUAL_WIDTH = 2.38;
const CORE_VISUAL_HEIGHT = 1.58;

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/**
 * Computes exact asymmetric frustum offset + uniform model scale so the Chapter 00
 * 3D wireframe sits centered inside HeroSection's active CAD stage reticle across
 * both desktop (right panel) and mobile/tablet (below profile brief) viewports.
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
  const endProgress = isDesktop
    ? DESKTOP_TRANSITION_END_PROGRESS
    : COMPACT_TRANSITION_END_PROGRESS;

  if (!stageEl || fullWidth <= 0 || fullHeight <= 0 || progress >= endProgress) {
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

  const blend = 1 - smoothstep01(progress / endProgress);
  const boxCenterX = rect.left + rect.width * 0.5;
  const rawCenterY = rect.top + rect.height * 0.5;

  // Desktop clamps vertically to avoid pulling into top bezel; mobile/tablet tracks the stage box directly
  const boxCenterY = isDesktop
    ? Math.max(fullHeight * 0.44, Math.min(fullHeight * 0.62, rawCenterY))
    : Math.max(64 + rect.height * 0.5, Math.min(fullHeight + rect.height * 0.5, rawCenterY));

  const offsetX = (fullWidth * 0.5 - boxCenterX) * blend;
  const offsetY = (fullHeight * 0.5 - boxCenterY) * blend;

  // Convert pixel box dimensions into world-space size at z = 0 for current cameraZ & fov
  const halfFovRad = THREE.MathUtils.degToRad(fovDeg * 0.5);
  const worldFullHeight = 2 * Math.max(1, cameraZ) * Math.tan(halfFovRad);
  const worldBoxHeight = worldFullHeight * (rect.height / fullHeight);
  const worldBoxWidth = worldFullHeight * (rect.width / fullHeight);

  const scaleForHeight = (worldBoxHeight * 0.8) / CORE_VISUAL_HEIGHT;
  const scaleForWidth = (worldBoxWidth * 0.84) / CORE_VISUAL_WIDTH;
  const minScale = isDesktop ? 0.55 : 0.38;
  const maxScale = isDesktop ? 1.05 : 0.95;
  const fittedScale = Math.max(minScale, Math.min(maxScale, Math.min(scaleForHeight, scaleForWidth)));

  return {
    active: blend > 0.002,
    blend,
    offsetX,
    offsetY,
    objectScale: fittedScale,
  };
}
