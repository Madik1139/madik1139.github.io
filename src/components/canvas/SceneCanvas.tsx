import { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import {
  isScrollLocked,
  scrollState,
  subscribeSandboxConfig,
  subscribeScrollLock,
} from '../../state/scrollStore';
import { CameraRig } from './CameraRig';
import { ModularCore } from './ModularCore';
import type { ViewportTier } from './sceneKeyframes';
import { StaticBlueprintFallback } from './StaticBlueprintFallback';

interface SceneCanvasProps {
  readonly reducedMotion?: boolean;
}

function resolveViewportTier(): ViewportTier {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'desktop';
  }
  if (window.matchMedia('(max-width: 767px)').matches) {
    return 'mobile';
  }
  if (window.matchMedia('(max-width: 1023px)').matches) {
    return 'tablet';
  }
  return 'desktop';
}

function useViewportTier(): ViewportTier {
  const [viewport, setViewport] = useState<ViewportTier>(resolveViewportTier);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const tabletQuery = window.matchMedia('(max-width: 1023px)');
    const sync = () => setViewport(resolveViewportTier());

    sync();
    mobileQuery.addEventListener('change', sync);
    tabletQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      tabletQuery.removeEventListener('change', sync);
    };
  }, []);

  return viewport;
}

/**
 * Single persistent R3F <Canvas> layer (L1, z-10) locked behind DOM CV content.
 * Includes WebGL capability detection, runtime context-loss fallback, and
 * `frameloop="demand"` static pose freeze when `prefers-reduced-motion: reduce` is active.
 */
export function SceneCanvas({ reducedMotion: reducedMotionProp }: SceneCanvasProps = {}) {
  const detectedReducedMotion = useReducedMotion();
  const reducedMotion = reducedMotionProp ?? detectedReducedMotion;
  const viewport = useViewportTier();
  const isCompactViewport = viewport !== 'desktop';

  const [contextLost, setContextLost] = useState(false);
  const [scrollLocked, setScrollLockedState] = useState<boolean>(() => isScrollLocked());
  const [sandboxFullscreen, setSandboxFullscreen] = useState<boolean>(
    () => scrollState.sandbox.fullscreen
  );
  const canvasWrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setScrollLockedState(isScrollLocked());
    return subscribeScrollLock(setScrollLockedState);
  }, []);

  useEffect(() => {
    setSandboxFullscreen(scrollState.sandbox.fullscreen);
    return subscribeSandboxConfig(() => {
      setSandboxFullscreen(scrollState.sandbox.fullscreen);
    });
  }, []);

  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault();
    setContextLost(true);
  }, []);

  useEffect(() => {
    if (!contextLost) return;
    const el = canvasElRef.current;
    if (!el) return;
    el.removeEventListener('webglcontextlost', handleContextLost);
    canvasElRef.current = null;
  }, [contextLost, handleContextLost]);

  useEffect(() => {
    return () => {
      const el = canvasElRef.current;
      if (!el) return;
      el.removeEventListener('webglcontextlost', handleContextLost);
      canvasElRef.current = null;
    };
  }, [handleContextLost]);

  if (contextLost) {
    return <StaticBlueprintFallback />;
  }

  return (
    <div
      ref={canvasWrapperRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${sandboxFullscreen ? 'z-50' : 'z-10'}`}
    >
        <Canvas
          frameloop={reducedMotion || (scrollLocked && !sandboxFullscreen) ? 'demand' : 'always'}
          dpr={isCompactViewport ? [1, 1.5] : [1, 2]}
          shadows={false}
          camera={{ fov: 38, near: 0.1, far: 50, position: [0, 0.4, 5.2] }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);

            const previousEl = canvasElRef.current;
            if (previousEl && previousEl !== gl.domElement) {
              previousEl.removeEventListener('webglcontextlost', handleContextLost);
            }

            canvasElRef.current = gl.domElement;
            gl.domElement.addEventListener('webglcontextlost', handleContextLost, false);
          }}
        >
          {/* Lightweight directional + ambient rig (zero real-time shadow maps) */}
          <ambientLight intensity={0.95} color="#94A3B8" />
          <directionalLight position={[5, 7, 6]} intensity={1.85} color="#F1F5F9" />
          <directionalLight position={[-6, 3, -5]} intensity={1.15} color="#38BDF8" />
          <directionalLight position={[2, -5, 3]} intensity={0.28} color="#F59E0B" />

          {/* Local procedural studio reflections — no external HDRI fetch */}
          <Environment resolution={64} frames={1}>
            <Lightformer
              form="rect"
              intensity={1.65}
              color="#F1F5F9"
              scale={[6, 2.2, 1]}
              position={[0, 5, 3]}
              rotation={[Math.PI / 2.6, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.15}
              color="#38BDF8"
              scale={[4.5, 4, 1]}
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 2.2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.35}
              color="#F59E0B"
              scale={[4, 2.2, 1]}
              position={[5, -2, 2]}
              rotation={[0, -Math.PI / 2.2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.75}
              color="#94A3B8"
              scale={[5, 2.5, 1]}
              position={[0, 3, -5]}
              rotation={[0.25, 0, 0]}
            />
          </Environment>

          <CameraRig
            viewport={viewport}
            reducedMotion={reducedMotion}
            canvasWrapperRef={canvasWrapperRef}
          />
          <ModularCore viewport={viewport} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
  );
}

export default SceneCanvas;
