import {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { hasPublicAsset, withBase } from '../../data/assetPaths';
import { scrollState, subscribeSandboxInvalidate } from '../../state/scrollStore';
import { computeHeroStageFraming } from './heroStageFraming';
import { CORE_COLORS, createModularCorePalette } from './modularCoreFrame';
import {
  animateGlbCoreFrame,
  disposeGlbCoreScene,
  prepareGlbCoreScene,
  type PreparedGlbCore,
} from './modularCoreGlb';
import { ProceduralModularCore, type ModularCoreProps } from './ProceduralModularCore';
import {
  createInterpolatedSceneState,
  getSandboxSceneState,
  getStaticReducedMotionState,
  interpolateKeyframes,
} from './sceneKeyframes';

const MODULAR_CORE_GLB_ASSET = 'models/modular-core.glb';
const LOCAL_DRACO_WASM_ASSET = 'draco/draco_decoder.wasm';

const HAS_GLB_MODEL = hasPublicAsset(MODULAR_CORE_GLB_ASSET);
const GLB_MODEL_URL = withBase(MODULAR_CORE_GLB_ASSET);
const DRACO_DECODER_CONFIG: boolean | string = hasPublicAsset(LOCAL_DRACO_WASM_ASSET)
  ? withBase('draco/')
  : true;

interface GlbErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface GlbErrorBoundaryState {
  readonly hasError: boolean;
}

class GlbErrorBoundary extends Component<GlbErrorBoundaryProps, GlbErrorBoundaryState> {
  public override state: GlbErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): GlbErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(): void {
    // Gracefully fall back to procedural core when GLB decoding fails.
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface GlbModularCoreProps extends ModularCoreProps {
  readonly url: string;
}

/**
 * Loads `public/models/modular-core.glb` via `useGLTF` with Draco decoding and
 * binds the 5 mandatory node groups (`Shell_Outer`, `Layer_Frontend`,
 * `Layer_Logic`, `Layer_Infra`, `Core_Signal`). Falls back cleanly to the
 * procedural geometry if the model omits any required contract node.
 */
function GlbModularCore({ url, viewport, reducedMotion }: GlbModularCoreProps) {
  const gltf = useGLTF(url, DRACO_DECODER_CONFIG);
  const { invalidate, size, camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const sampleRef = useRef(createInterpolatedSceneState());
  const palette = useMemo(() => createModularCorePalette(), []);

  const [prepared, setPrepared] = useState<PreparedGlbCore | null>(() =>
    prepareGlbCoreScene(gltf.scene)
  );
  const lastSourceSceneRef = useRef<THREE.Object3D>(gltf.scene);
  const disposedRef = useRef(false);

  useEffect(() => {
    if (lastSourceSceneRef.current !== gltf.scene || disposedRef.current) {
      lastSourceSceneRef.current = gltf.scene;
      disposedRef.current = false;
      setPrepared(prepareGlbCoreScene(gltf.scene));
    }
  }, [gltf.scene]);

  useEffect(() => {
    if (!prepared) return;
    disposedRef.current = false;
    return () => {
      disposedRef.current = true;
      disposeGlbCoreScene(prepared);
    };
  }, [prepared]);

  useLayoutEffect(() => {
    if (!prepared || !rootRef.current || !reducedMotion) return;
    const staticSample = getStaticReducedMotionState(viewport, sampleRef.current);
    animateGlbCoreFrame(
      rootRef.current,
      prepared,
      coreLightRef.current,
      palette,
      staticSample,
      0,
      0.016,
      viewport !== 'desktop',
      true
    );
    invalidate();
  }, [prepared, viewport, reducedMotion, palette, invalidate]);

  useEffect(() => {
    if (!reducedMotion || !prepared) return;
    return subscribeSandboxInvalidate(() => {
      if (!rootRef.current) return;
      const sample = scrollState.sandbox.active
        ? getSandboxSceneState(
            viewport,
            scrollState.sandbox.explodeFactor,
            scrollState.sandbox.wireframe,
            sampleRef.current
          )
        : getStaticReducedMotionState(viewport, sampleRef.current);
      animateGlbCoreFrame(
        rootRef.current,
        prepared,
        coreLightRef.current,
        palette,
        sample,
        0,
        0.016,
        viewport !== 'desktop',
        true
      );
      invalidate();
    });
  }, [prepared, viewport, reducedMotion, palette, invalidate]);

  useFrame((state, delta) => {
    if (!prepared || !rootRef.current) return;

    const dt = Math.min(delta, 0.05);
    const sample = scrollState.sandbox.active
      ? getSandboxSceneState(
          viewport,
          scrollState.sandbox.explodeFactor,
          scrollState.sandbox.wireframe,
          sampleRef.current
        )
      : reducedMotion
        ? getStaticReducedMotionState(viewport, sampleRef.current)
        : interpolateKeyframes(scrollState.progress, viewport, sampleRef.current);

    if (!scrollState.sandbox.active && !reducedMotion) {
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
      if (heroFraming.active) {
        sample.objectOffsetX = THREE.MathUtils.lerp(sample.objectOffsetX, 0, heroFraming.blend);
        sample.objectOffsetY = THREE.MathUtils.lerp(sample.objectOffsetY, 0, heroFraming.blend);
        sample.objectScale = THREE.MathUtils.lerp(
          sample.objectScale,
          heroFraming.objectScale,
          heroFraming.blend
        );
      }
    }

    animateGlbCoreFrame(
      rootRef.current,
      prepared,
      coreLightRef.current,
      palette,
      sample,
      state.clock.getElapsedTime(),
      dt,
      viewport !== 'desktop',
      reducedMotion
    );
  });

  if (!prepared) {
    return <ProceduralModularCore viewport={viewport} reducedMotion={reducedMotion} />;
  }

  return (
    <group ref={rootRef} name="ModularCore_Root" position={[0, 0, 0]}>
      <primitive object={prepared.scene} />
      <pointLight
        ref={coreLightRef}
        color={CORE_COLORS.accentAmber}
        intensity={0.9}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}

/**
 * Modular Precision Core entry component.
 * Automatically mounts the Draco-compressed `.glb` model when
 * `public/models/modular-core.glb` exists at build/dev time, and silently falls
 * back to `ProceduralModularCore` with zero network 404 requests otherwise.
 */
export function ModularCore({ viewport, reducedMotion }: ModularCoreProps) {
  if (!HAS_GLB_MODEL) {
    return <ProceduralModularCore viewport={viewport} reducedMotion={reducedMotion} />;
  }

  const proceduralFallback = (
    <ProceduralModularCore viewport={viewport} reducedMotion={reducedMotion} />
  );

  return (
    <GlbErrorBoundary fallback={proceduralFallback}>
      <Suspense fallback={proceduralFallback}>
        <GlbModularCore
          url={GLB_MODEL_URL}
          viewport={viewport}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </GlbErrorBoundary>
  );
}
