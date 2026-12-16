import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import { ModularCore } from './ModularCore';

function useViewportState() {
  const [viewport, setViewport] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, reducedMotion: false };
    }
    return {
      isMobile: window.matchMedia('(max-width: 767px)').matches,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setViewport({
        isMobile: mobileQuery.matches,
        reducedMotion: motionQuery.matches,
      });
    };

    sync();
    mobileQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);

    return () => {
      mobileQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return viewport;
}

/**
 * Single persistent R3F <Canvas> layer (L1, z-10) locked behind DOM CV content.
 * Uses lightweight directional + procedural Lightformer environment without shadow maps.
 */
export function SceneCanvas() {
  const { isMobile, reducedMotion } = useViewportState();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        shadows={false}
        camera={{ fov: 38, near: 0.1, far: 50, position: [0, 0.4, 5.2] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        {/* Lightweight directional + ambient rig (zero real-time shadow maps) */}
        <ambientLight intensity={0.55} color="#94A3B8" />
        <directionalLight position={[5, 7, 6]} intensity={1.35} color="#F1F5F9" />
        <directionalLight position={[-6, 3, -5]} intensity={0.8} color="#38BDF8" />
        <directionalLight position={[2, -5, 3]} intensity={0.45} color="#F59E0B" />

        {/* Local procedural studio reflections — no external HDRI fetch */}
        <Environment resolution={64} frames={1}>
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#F1F5F9"
            scale={[6, 2, 1]}
            position={[0, 5, 3]}
            rotation={[Math.PI / 2.6, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#38BDF8"
            scale={[4, 4, 1]}
            position={[-5, 1, 2]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#F59E0B"
            scale={[4, 2, 1]}
            position={[5, -2, 2]}
            rotation={[0, -Math.PI / 2.2, 0]}
          />
        </Environment>

        <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />
        <ModularCore isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
