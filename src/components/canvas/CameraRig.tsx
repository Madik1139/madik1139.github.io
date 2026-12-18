import { useCallback, useEffect, useRef, useState, type ComponentRef, type RefObject } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  scrollState,
  subscribeSandboxConfig,
  subscribeSandboxInvalidate,
} from '../../state/scrollStore';
import { computeHeroStageFraming } from './heroStageFraming';
import {
  clampSandboxPanTarget,
  clearSandboxViewportFraming,
  createSandboxViewportSyncState,
  syncSandboxViewportFraming,
} from './sandboxViewportSync';
import {
  createInterpolatedSceneState,
  getSandboxCameraPose,
  getStaticReducedMotionState,
  interpolateKeyframes,
  type ViewportTier,
} from './sceneKeyframes';

interface CameraRigProps {
  readonly viewport: ViewportTier;
  readonly reducedMotion: boolean;
  readonly canvasWrapperRef: RefObject<HTMLDivElement | null>;
}

type OrbitControlsHandle = ComponentRef<typeof OrbitControls>;
type SandboxCameraPhase = 'idle' | 'entering' | 'resetting' | 'manual';

interface SandboxRigConfig {
  readonly active: boolean;
  readonly fullscreen: boolean;
  readonly touchControlEnabled: boolean;
  readonly wheelZoomEnabled: boolean;
  readonly viewportElement: HTMLElement | null;
}

function readSandboxRigConfig(): SandboxRigConfig {
  return {
    active: scrollState.sandbox.active,
    fullscreen: scrollState.sandbox.fullscreen,
    touchControlEnabled: scrollState.sandbox.touchControlEnabled,
    wheelZoomEnabled: scrollState.sandbox.wheelZoomEnabled,
    viewportElement: scrollState.sandbox.viewportElement,
  };
}

function detectCoarsePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(pointer: coarse)').matches;
}

const ORBIT_MOUSE_BUTTONS = {
  LEFT: THREE.MOUSE.ROTATE,
  MIDDLE: THREE.MOUSE.DOLLY,
  RIGHT: THREE.MOUSE.PAN,
} as const;

export function CameraRig({ viewport, reducedMotion, canvasWrapperRef }: CameraRigProps) {
  const { camera, size, invalidate } = useThree();
  const sampleRef = useRef(createInterpolatedSceneState());
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const controlsRef = useRef<OrbitControlsHandle | null>(null);
  const offsetVecRef = useRef(new THREE.Vector3());
  const desiredPosRef = useRef(new THREE.Vector3());
  const desiredTargetRef = useRef(new THREE.Vector3());
  const panDeltaRef = useRef(new THREE.Vector3());
  const clampedTargetRef = useRef(new THREE.Vector3());
  const panCorrectionRef = useRef(new THREE.Vector3());
  const viewportSyncRef = useRef(createSandboxViewportSyncState());
  const heroViewOffsetActiveRef = useRef(false);
  const heroLastOffsetXRef = useRef(0);
  const heroLastOffsetYRef = useRef(0);
  const heroLastWidthRef = useRef(0);
  const heroLastHeightRef = useRef(0);
  const canvasOpacityRef = useRef(1);
  const lastCanvasOpacityStrRef = useRef('');

  const applyCanvasOpacity = useCallback(
    (targetOpacity: number, dt: number, snap: boolean) => {
      const wrapper = canvasWrapperRef.current;
      if (!wrapper) return;
      const clampedTarget = Math.max(0, Math.min(1, targetOpacity));
      const next = snap
        ? clampedTarget
        : THREE.MathUtils.damp(canvasOpacityRef.current, clampedTarget, 5.5, dt);
      canvasOpacityRef.current = Math.abs(next - clampedTarget) < 0.002 ? clampedTarget : next;
      const formatted =
        canvasOpacityRef.current >= 0.998 ? '' : canvasOpacityRef.current.toFixed(3);
      if (formatted !== lastCanvasOpacityStrRef.current) {
        wrapper.style.opacity = formatted;
        lastCanvasOpacityStrRef.current = formatted;
      }
    },
    [canvasWrapperRef]
  );

  const wasSandboxActiveRef = useRef(false);
  const sandboxPhaseRef = useRef<SandboxCameraPhase>('idle');
  const lastResetTokenRef = useRef(scrollState.sandbox.resetToken);

  const [sandboxConfig, setSandboxConfig] = useState<SandboxRigConfig>(readSandboxRigConfig);
  const [isCoarsePointer, setIsCoarsePointer] = useState<boolean>(detectCoarsePointer);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(pointer: coarse)');
    const sync = () => setIsCoarsePointer(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setSandboxConfig(readSandboxRigConfig());
    return subscribeSandboxConfig(() => {
      setSandboxConfig(readSandboxRigConfig());
    });
  }, []);

  useEffect(() => {
    return subscribeSandboxInvalidate(() => {
      if (reducedMotion) {
        invalidate();
      }
    });
  }, [reducedMotion, invalidate]);

  const isTouchFirst = viewport === 'mobile' || isCoarsePointer;
  const shouldConnectOrbit =
    sandboxConfig.active &&
    sandboxConfig.viewportElement !== null &&
    (!isTouchFirst || sandboxConfig.touchControlEnabled || sandboxConfig.fullscreen);

  const pose = getSandboxCameraPose(viewport);

  // Sync OrbitControls target when mounted and restore touchAction cleanly on detach
  useEffect(() => {
    const viewportEl = sandboxConfig.viewportElement;
    if (!shouldConnectOrbit || !viewportEl) return;

    const controls = controlsRef.current;
    if (controls) {
      controls.target.copy(lookTargetRef.current);
      controls.update();
    }

    return () => {
      // OrbitControls.connect() sets touchAction = 'none'; clear it on detach so vertical mobile scroll never traps.
      viewportEl.style.touchAction = '';
    };
  }, [shouldConnectOrbit, sandboxConfig.viewportElement]);

  // Clear camera viewOffset, canvas clip-path, and wrapper opacity on unmount
  useEffect(() => {
    const syncState = viewportSyncRef.current;
    return () => {
      clearSandboxViewportFraming(syncState, camera, canvasWrapperRef.current);
      if (heroViewOffsetActiveRef.current && camera instanceof THREE.PerspectiveCamera) {
        camera.clearViewOffset();
        heroViewOffsetActiveRef.current = false;
      }
      if (canvasWrapperRef.current) {
        canvasWrapperRef.current.style.opacity = '';
        lastCanvasOpacityStrRef.current = '';
      }
    };
  }, [camera, canvasWrapperRef]);

  // Keep reduced-motion on-demand frame aligned to the sandbox box when scrolling or resizing
  useEffect(() => {
    if (!reducedMotion || !sandboxConfig.active) return;

    let rafId: number | null = null;
    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncSandboxViewportFraming(
          viewportSyncRef.current,
          camera,
          canvasWrapperRef.current,
          scrollState.sandbox.viewportElement,
          size.width,
          size.height,
          1,
          0.016,
          true
        );
        invalidate();
      });
    };

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [reducedMotion, sandboxConfig.active, camera, canvasWrapperRef, size.width, size.height, invalidate]);

  // Keep static reduced-motion camera aligned when entering/leaving sandbox
  useEffect(() => {
    if (!reducedMotion) return;

    if (scrollState.sandbox.active) {
      applyCanvasOpacity(1, 0.016, true);
      camera.position.set(pose.position[0], pose.position[1], pose.position[2]);
      lookTargetRef.current.set(pose.target[0], pose.target[1], pose.target[2]);
      syncSandboxViewportFraming(
        viewportSyncRef.current,
        camera,
        canvasWrapperRef.current,
        scrollState.sandbox.viewportElement,
        size.width,
        size.height,
        1,
        0.016,
        true
      );
      if (controlsRef.current) {
        controlsRef.current.target.copy(lookTargetRef.current);
        controlsRef.current.update();
      } else {
        camera.lookAt(lookTargetRef.current);
      }
      invalidate();
      return;
    }

    clearSandboxViewportFraming(viewportSyncRef.current, camera, canvasWrapperRef.current);
    const sample = getStaticReducedMotionState(viewport, sampleRef.current);
    applyCanvasOpacity(sample.sceneDim, 0.016, true);
    camera.position.set(sample.cameraX, sample.cameraY, sample.cameraZ);
    lookTargetRef.current.set(0, sample.objectOffsetY * 0.35, 0);
    camera.lookAt(lookTargetRef.current);
    invalidate();
  }, [
    camera,
    canvasWrapperRef,
    viewport,
    reducedMotion,
    sandboxConfig.active,
    sandboxConfig.viewportElement,
    pose.position,
    pose.target,
    size.width,
    size.height,
    invalidate,
    applyCanvasOpacity,
  ]);

  const handleOrbitStart = useCallback(() => {
    sandboxPhaseRef.current = 'manual';
  }, []);

  const handleOrbitChange = useCallback(() => {
    if (sandboxPhaseRef.current !== 'manual') return;
    const controls = controlsRef.current;
    if (!controls) return;

    const currentPose = getSandboxCameraPose(viewport);
    desiredTargetRef.current.set(
      currentPose.target[0],
      currentPose.target[1],
      currentPose.target[2]
    );
    const maxPanRadius = viewport === 'mobile' ? 1.8 : 2.4;
    const wasClamped = clampSandboxPanTarget(
      camera,
      controls.target,
      desiredTargetRef.current,
      maxPanRadius,
      panDeltaRef.current,
      clampedTargetRef.current,
      panCorrectionRef.current
    );
    lookTargetRef.current.copy(controls.target);
    if (wasClamped && reducedMotion) {
      invalidate();
    }
  }, [camera, viewport, reducedMotion, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const sandbox = scrollState.sandbox;

    // Continuously align camera optical center & clip-path with the Chapter 06 viewport box
    syncSandboxViewportFraming(
      viewportSyncRef.current,
      camera,
      canvasWrapperRef.current,
      sandbox.viewportElement,
      size.width,
      size.height,
      sandbox.active ? 1 : 0,
      dt,
      reducedMotion
    );

    // 1. Sandbox Mode — pause scroll-driven camera override and yield control to OrbitControls
    if (sandbox.active) {
      heroViewOffsetActiveRef.current = false;
      applyCanvasOpacity(1, dt, reducedMotion);
      const currentPose = getSandboxCameraPose(viewport);
      desiredPosRef.current.set(
        currentPose.position[0],
        currentPose.position[1],
        currentPose.position[2]
      );
      desiredTargetRef.current.set(
        currentPose.target[0],
        currentPose.target[1],
        currentPose.target[2]
      );

      if (!wasSandboxActiveRef.current) {
        wasSandboxActiveRef.current = true;
        sandboxPhaseRef.current = 'entering';
        lastResetTokenRef.current = sandbox.resetToken;
      }

      if (sandbox.resetToken !== lastResetTokenRef.current) {
        lastResetTokenRef.current = sandbox.resetToken;
        sandboxPhaseRef.current = 'resetting';
      }

      // Apply discrete bounded zoom requests (+/- buttons or Ctrl+wheel)
      if (sandbox.zoomDeltaPending !== 0) {
        const zoomDelta = sandbox.zoomDeltaPending;
        sandbox.zoomDeltaPending = 0;
        const activeTarget = controlsRef.current
          ? controlsRef.current.target
          : lookTargetRef.current;

        offsetVecRef.current.copy(camera.position).sub(activeTarget);
        const currentDist = offsetVecRef.current.length();
        if (currentDist > 0.001) {
          const nextDist = THREE.MathUtils.clamp(
            currentDist + zoomDelta,
            currentPose.minDistance,
            currentPose.maxDistance
          );
          offsetVecRef.current.setLength(nextDist);
          camera.position.copy(activeTarget).add(offsetVecRef.current);
          controlsRef.current?.update();
        }
        sandboxPhaseRef.current = 'manual';
      }

      if (sandboxPhaseRef.current === 'entering' || sandboxPhaseRef.current === 'resetting') {
        if (reducedMotion) {
          camera.position.copy(desiredPosRef.current);
          lookTargetRef.current.copy(desiredTargetRef.current);
          if (controlsRef.current) {
            controlsRef.current.target.copy(lookTargetRef.current);
            controlsRef.current.update();
          } else {
            camera.lookAt(lookTargetRef.current);
          }
          sandboxPhaseRef.current = 'manual';
          return;
        }

        const entryDamping = 6.2;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          desiredPosRef.current.x,
          entryDamping,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          desiredPosRef.current.y,
          entryDamping,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          desiredPosRef.current.z,
          entryDamping,
          dt
        );

        lookTargetRef.current.x = THREE.MathUtils.damp(
          lookTargetRef.current.x,
          desiredTargetRef.current.x,
          entryDamping,
          dt
        );
        lookTargetRef.current.y = THREE.MathUtils.damp(
          lookTargetRef.current.y,
          desiredTargetRef.current.y,
          entryDamping,
          dt
        );
        lookTargetRef.current.z = THREE.MathUtils.damp(
          lookTargetRef.current.z,
          desiredTargetRef.current.z,
          entryDamping,
          dt
        );

        if (controlsRef.current) {
          controlsRef.current.target.copy(lookTargetRef.current);
          controlsRef.current.update();
        } else {
          camera.lookAt(lookTargetRef.current);
        }

        if (
          camera.position.distanceTo(desiredPosRef.current) < 0.025 &&
          lookTargetRef.current.distanceTo(desiredTargetRef.current) < 0.015
        ) {
          sandboxPhaseRef.current = 'manual';
        }
        return;
      }

      // Manual orbit & right-click pan phase: OrbitControls owns camera transforms with bounded pan radius
      if (controlsRef.current) {
        const maxPanRadius = viewport === 'mobile' ? 1.8 : 2.4;
        if (
          clampSandboxPanTarget(
            camera,
            controlsRef.current.target,
            desiredTargetRef.current,
            maxPanRadius,
            panDeltaRef.current,
            clampedTargetRef.current,
            panCorrectionRef.current
          )
        ) {
          controlsRef.current.update();
        }
        lookTargetRef.current.copy(controlsRef.current.target);
      } else {
        camera.lookAt(lookTargetRef.current);
      }
      return;
    }

    // 2. Scrollytelling Mode (Chapters 00-05) — smooth handback from Sandbox
    if (wasSandboxActiveRef.current) {
      wasSandboxActiveRef.current = false;
      sandboxPhaseRef.current = 'idle';
    }

    if (reducedMotion) {
      const sample = getStaticReducedMotionState(viewport, sampleRef.current);
      applyCanvasOpacity(sample.sceneDim, dt, true);
      camera.position.set(sample.cameraX, sample.cameraY, sample.cameraZ);
      lookTargetRef.current.set(0, sample.objectOffsetY * 0.35, 0);
      camera.lookAt(lookTargetRef.current);
      return;
    }

    const sample = interpolateKeyframes(scrollState.progress, viewport, sampleRef.current);

    // Dynamically center Chapter 00 optical frustum onto HeroSection's active CAD stage reticle
    const fovDeg = camera instanceof THREE.PerspectiveCamera ? camera.fov : 38;
    const heroFraming = computeHeroStageFraming(
      scrollState.heroStageElement,
      scrollState.progress,
      size.width,
      size.height,
      sample.cameraZ,
      fovDeg,
      viewport === 'desktop'
    );

    const effectiveSceneDim = heroFraming.active
      ? THREE.MathUtils.lerp(sample.sceneDim, 1, heroFraming.blend)
      : sample.sceneDim;
    applyCanvasOpacity(effectiveSceneDim, dt, false);

    if (heroFraming.active && camera instanceof THREE.PerspectiveCamera) {
      const changed =
        !heroViewOffsetActiveRef.current ||
        heroLastWidthRef.current !== size.width ||
        heroLastHeightRef.current !== size.height ||
        Math.abs(heroFraming.offsetX - heroLastOffsetXRef.current) > 0.1 ||
        Math.abs(heroFraming.offsetY - heroLastOffsetYRef.current) > 0.1;

      if (changed) {
        camera.setViewOffset(
          size.width,
          size.height,
          heroFraming.offsetX,
          heroFraming.offsetY,
          size.width,
          size.height
        );
        heroViewOffsetActiveRef.current = true;
        heroLastWidthRef.current = size.width;
        heroLastHeightRef.current = size.height;
        heroLastOffsetXRef.current = heroFraming.offsetX;
        heroLastOffsetYRef.current = heroFraming.offsetY;
      }
    } else if (heroViewOffsetActiveRef.current && camera instanceof THREE.PerspectiveCamera) {
      camera.clearViewOffset();
      heroViewOffsetActiveRef.current = false;
    }

    const effectiveCameraX = heroFraming.active
      ? THREE.MathUtils.lerp(sample.cameraX, 0, heroFraming.blend)
      : sample.cameraX;
    const effectiveOffsetX = heroFraming.active
      ? THREE.MathUtils.lerp(sample.objectOffsetX, 0, heroFraming.blend)
      : sample.objectOffsetX;
    const effectiveOffsetY = heroFraming.active
      ? THREE.MathUtils.lerp(sample.objectOffsetY, 0, heroFraming.blend)
      : sample.objectOffsetY;

    const pointerInfluence = viewport !== 'desktop' ? 0 : heroFraming.active ? 0.14 : 0.24;
    const targetX = effectiveCameraX + scrollState.pointer.x * pointerInfluence;
    const targetY = sample.cameraY + scrollState.pointer.y * (pointerInfluence * 0.7);
    const targetZ = sample.cameraZ;

    const damping = 5.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, damping, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, damping, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, damping, dt);

    lookTargetRef.current.x = THREE.MathUtils.damp(
      lookTargetRef.current.x,
      effectiveOffsetX * 0.22,
      damping,
      dt
    );
    lookTargetRef.current.y = THREE.MathUtils.damp(
      lookTargetRef.current.y,
      effectiveOffsetY * 0.35,
      damping,
      dt
    );
    lookTargetRef.current.z = THREE.MathUtils.damp(lookTargetRef.current.z, 0, damping, dt);

    camera.lookAt(lookTargetRef.current);
  });

  if (!shouldConnectOrbit || !sandboxConfig.viewportElement) {
    return null;
  }

  return (
    <OrbitControls
      key={sandboxConfig.fullscreen ? 'sandbox-fullscreen' : 'sandbox-inline'}
      ref={controlsRef}
      domElement={sandboxConfig.viewportElement}
      enableRotate
      enablePan
      screenSpacePanning
      enableZoom={isTouchFirst || sandboxConfig.fullscreen ? true : sandboxConfig.wheelZoomEnabled}
      enableDamping={!reducedMotion}
      dampingFactor={0.075}
      rotateSpeed={0.82}
      panSpeed={0.7}
      zoomSpeed={0.85}
      mouseButtons={ORBIT_MOUSE_BUTTONS}
      minDistance={pose.minDistance}
      maxDistance={pose.maxDistance}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI - 0.2}
      onStart={handleOrbitStart}
      onChange={handleOrbitChange}
    />
  );
}
