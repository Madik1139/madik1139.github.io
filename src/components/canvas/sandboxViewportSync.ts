import * as THREE from 'three';

export interface SandboxViewportSyncState {
  alignBlend: number;
  hasViewOffset: boolean;
  lastWidth: number;
  lastHeight: number;
  lastOffsetX: number;
  lastOffsetY: number;
  lastClipPath: string;
}

export function createSandboxViewportSyncState(): SandboxViewportSyncState {
  return {
    alignBlend: 0,
    hasViewOffset: false,
    lastWidth: 0,
    lastHeight: 0,
    lastOffsetX: 0,
    lastOffsetY: 0,
    lastClipPath: '',
  };
}

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/**
 * Aligns the PerspectiveCamera optical center with the Chapter 06 inspection stage box
 * via asymmetric frustum viewOffset and smoothly clips the persistent canvas container
 * to the stage bounds so zoom/pan never bleeds outside the viewport reticle.
 */
export function syncSandboxViewportFraming(
  state: SandboxViewportSyncState,
  camera: THREE.Camera,
  canvasWrapper: HTMLDivElement | null,
  stageEl: HTMLElement | null,
  fullWidth: number,
  fullHeight: number,
  targetBlend: number,
  dt: number,
  snap: boolean
): void {
  const rect = stageEl ? stageEl.getBoundingClientRect() : null;
  let effectiveTargetBlend = targetBlend;

  // Prevent sudden downward teleport & bottom-edge clipping while stageEl is still entering from below
  if (rect && targetBlend > 0 && fullHeight > 0 && rect.height > 0) {
    const bottomEnteredRatio = Math.max(0, Math.min(1, (fullHeight - rect.top) / rect.height));
    effectiveTargetBlend = targetBlend * smoothstep01((bottomEnteredRatio - 0.55) / 0.35);
  }

  if (snap) {
    state.alignBlend = effectiveTargetBlend;
  } else {
    state.alignBlend = THREE.MathUtils.damp(state.alignBlend, effectiveTargetBlend, 5.5, dt);
    if (effectiveTargetBlend >= 0.999 && 1 - state.alignBlend < 0.002) {
      state.alignBlend = 1;
    } else if (effectiveTargetBlend <= 0.001 && state.alignBlend < 0.002) {
      state.alignBlend = 0;
    }
  }

  const blend = state.alignBlend;
  if (blend <= 0 || !rect || fullWidth <= 0 || fullHeight <= 0) {
    clearSandboxViewportFraming(state, camera, canvasWrapper);
    return;
  }

  const boxCenterX = rect.left + rect.width * 0.5;
  const boxCenterY = rect.top + rect.height * 0.5;

  const offsetX = (fullWidth * 0.5 - boxCenterX) * blend;
  const offsetY = (fullHeight * 0.5 - boxCenterY) * blend;

  if (camera instanceof THREE.PerspectiveCamera) {
    const changed =
      !state.hasViewOffset ||
      state.lastWidth !== fullWidth ||
      state.lastHeight !== fullHeight ||
      Math.abs(offsetX - state.lastOffsetX) > 0.1 ||
      Math.abs(offsetY - state.lastOffsetY) > 0.1;

    if (changed) {
      camera.setViewOffset(fullWidth, fullHeight, offsetX, offsetY, fullWidth, fullHeight);
      state.hasViewOffset = true;
      state.lastWidth = fullWidth;
      state.lastHeight = fullHeight;
      state.lastOffsetX = offsetX;
      state.lastOffsetY = offsetY;
    }
  }

  if (canvasWrapper) {
    const insetTop = Math.max(0, Math.min(fullHeight, rect.top));
    const insetRight = Math.max(0, Math.min(fullWidth, fullWidth - rect.right));
    const insetBottom = Math.max(0, Math.min(fullHeight - insetTop, fullHeight - rect.bottom));
    const insetLeft = Math.max(0, Math.min(fullWidth - insetRight, rect.left));

    const top = (insetTop * blend).toFixed(1);
    const right = (insetRight * blend).toFixed(1);
    const bottom = (insetBottom * blend).toFixed(1);
    const left = (insetLeft * blend).toFixed(1);
    const radius = (8 * blend).toFixed(1);
    const nextClipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;

    if (nextClipPath !== state.lastClipPath) {
      canvasWrapper.style.clipPath = nextClipPath;
      state.lastClipPath = nextClipPath;
    }
  }
}

export function clearSandboxViewportFraming(
  state: SandboxViewportSyncState,
  camera: THREE.Camera,
  canvasWrapper: HTMLDivElement | null
): void {
  if (state.hasViewOffset && camera instanceof THREE.PerspectiveCamera) {
    camera.clearViewOffset();
    state.hasViewOffset = false;
  }
  if (canvasWrapper && state.lastClipPath !== '') {
    canvasWrapper.style.clipPath = '';
    state.lastClipPath = '';
  }
}

/**
 * Keeps right-click / two-finger pan target within a bounded radius around the
 * model pivot, shifting camera.position by the identical correction delta so
 * hitting the boundary never introduces spurious rotation.
 */
export function clampSandboxPanTarget(
  camera: THREE.Camera,
  target: THREE.Vector3,
  baseTarget: THREE.Vector3,
  maxRadius: number,
  scratchDelta: THREE.Vector3,
  scratchClamped: THREE.Vector3,
  scratchCorrection: THREE.Vector3
): boolean {
  scratchDelta.copy(target).sub(baseTarget);
  if (scratchDelta.lengthSq() <= maxRadius * maxRadius) {
    return false;
  }

  scratchDelta.setLength(maxRadius);
  scratchClamped.copy(baseTarget).add(scratchDelta);
  scratchCorrection.copy(scratchClamped).sub(target);
  target.copy(scratchClamped);
  camera.position.add(scratchCorrection);
  return true;
}
