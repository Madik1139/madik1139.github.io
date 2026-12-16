import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import {
  animateModularCoreFrame,
  CORE_COLORS,
  createModularCorePalette,
  type ModularCoreNodes,
} from './modularCoreFrame';
import {
  createCoreGeometries,
  disposeCoreGeometries,
  SHELL_CORNER_POSITIONS,
  type CoreGeometries,
} from './modularCoreGeometry';
import {
  createInterpolatedSceneState,
  getStaticReducedMotionState,
  interpolateKeyframes,
} from './sceneKeyframes';

export interface ModularCoreProps {
  readonly isMobile: boolean;
  readonly reducedMotion: boolean;
}

interface ProceduralResources {
  readonly geometries: CoreGeometries;
  readonly sharedShellMaterials: {
    readonly sideSolid: THREE.MeshStandardMaterial;
    readonly cornerRail: THREE.MeshStandardMaterial;
    readonly sideEdge: THREE.LineBasicMaterial;
  };
}

function createProceduralResources(): ProceduralResources {
  return {
    geometries: createCoreGeometries(),
    sharedShellMaterials: {
      sideSolid: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.slateDark,
        metalness: 0.45,
        roughness: 0.55,
        transparent: true,
        opacity: 0.12,
      }),
      cornerRail: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.slateElevated,
        metalness: 0.55,
        roughness: 0.42,
        transparent: true,
        opacity: 1,
      }),
      sideEdge: new THREE.LineBasicMaterial({
        color: CORE_COLORS.borderSlate,
        transparent: true,
        opacity: 0.45,
      }),
    },
  };
}

function disposeProceduralResources(resources: ProceduralResources): void {
  disposeCoreGeometries(resources.geometries);
  resources.sharedShellMaterials.sideSolid.dispose();
  resources.sharedShellMaterials.cornerRail.dispose();
  resources.sharedShellMaterials.sideEdge.dispose();
}

/**
 * Procedural 3D Modular Precision Core.
 * Strictly preserves the 5-group/mesh naming contract with pivot at (0, 0, 0):
 * - Shell_Outer
 * - Layer_Frontend
 * - Layer_Logic
 * - Layer_Infra
 * - Core_Signal
 */
export function ProceduralModularCore({ isMobile, reducedMotion }: ModularCoreProps) {
  const { invalidate } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const shellOuterRef = useRef<THREE.Group>(null);
  const shellLeftPanelRef = useRef<THREE.Group>(null);
  const shellRightPanelRef = useRef<THREE.Group>(null);
  const layerFrontendRef = useRef<THREE.Group>(null);
  const layerLogicRef = useRef<THREE.Group>(null);
  const layerInfraRef = useRef<THREE.Group>(null);
  const coreSignalRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  const shellWireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const frontendSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const frontendEdgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const logicSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const logicEdgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const infraSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const infraEdgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const coreSolidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreWireMatRef = useRef<THREE.LineBasicMaterial>(null);

  const sampleRef = useRef(createInterpolatedSceneState());
  const nodesRef = useRef<ModularCoreNodes | null>(null);
  const palette = useMemo(() => createModularCorePalette(), []);

  // StrictMode-safe imperative Three.js resource lifecycle:
  // synchronous on first render, cleanly recreated if React 18 StrictMode replays effects.
  const [resources, setResources] = useState<ProceduralResources>(() =>
    createProceduralResources()
  );
  const disposedRef = useRef(false);
  const { geometries, sharedShellMaterials } = resources;

  useLayoutEffect(() => {
    nodesRef.current = {
      root: rootRef.current,
      shellOuter: shellOuterRef.current,
      shellLeftPanel: shellLeftPanelRef.current,
      shellRightPanel: shellRightPanelRef.current,
      layerFrontend: layerFrontendRef.current,
      layerLogic: layerLogicRef.current,
      layerInfra: layerInfraRef.current,
      coreSignal: coreSignalRef.current,
      coreLight: coreLightRef.current,
      shellSolidMat: sharedShellMaterials.sideSolid,
      shellRailMat: sharedShellMaterials.cornerRail,
      shellWireMat: shellWireMatRef.current,
      shellSideEdgeMat: sharedShellMaterials.sideEdge,
      frontendSolidMat: frontendSolidMatRef.current,
      frontendEdgeMat: frontendEdgeMatRef.current,
      logicSolidMat: logicSolidMatRef.current,
      logicEdgeMat: logicEdgeMatRef.current,
      infraSolidMat: infraSolidMatRef.current,
      infraEdgeMat: infraEdgeMatRef.current,
      coreSolidMat: coreSolidMatRef.current,
      coreWireMat: coreWireMatRef.current,
    };

    if (reducedMotion && nodesRef.current) {
      const staticSample = getStaticReducedMotionState(isMobile, sampleRef.current);
      animateModularCoreFrame(nodesRef.current, palette, staticSample, 0, 0.016, isMobile, true);
      invalidate();
    }

    return () => {
      nodesRef.current = null;
    };
  }, [sharedShellMaterials, isMobile, reducedMotion, palette, invalidate]);

  useEffect(() => {
    if (disposedRef.current) {
      disposedRef.current = false;
      setResources(createProceduralResources());
      return;
    }

    return () => {
      disposedRef.current = true;
      disposeProceduralResources(resources);
    };
  }, [resources]);

  useFrame((state, delta) => {
    const nodes = nodesRef.current;
    if (!nodes) return;

    const dt = Math.min(delta, 0.05);
    const sample = reducedMotion
      ? getStaticReducedMotionState(isMobile, sampleRef.current)
      : interpolateKeyframes(scrollState.progress, isMobile, sampleRef.current);

    animateModularCoreFrame(
      nodes,
      palette,
      sample,
      state.clock.getElapsedTime(),
      dt,
      isMobile,
      reducedMotion
    );
  });

  return (
    <group ref={rootRef} name="ModularCore_Root" position={[0, 0, 0]}>
      {/* 1. Shell_Outer */}
      <group ref={shellOuterRef} name="Shell_Outer">
        <lineSegments geometry={geometries.shellEdges}>
          <lineBasicMaterial
            ref={shellWireMatRef}
            color={CORE_COLORS.accentCyan}
            transparent
            opacity={0.85}
          />
        </lineSegments>

        {SHELL_CORNER_POSITIONS.map(([x, y, z], index) => (
          <mesh
            key={index}
            position={[x, y, z]}
            geometry={geometries.shellCornerRail}
            material={sharedShellMaterials.cornerRail}
          />
        ))}

        <group ref={shellLeftPanelRef} position={[-1.06, 0, 0]}>
          <mesh
            geometry={geometries.shellPanelX}
            material={sharedShellMaterials.sideSolid}
          />
          <lineSegments
            geometry={geometries.shellPanelXEdges}
            material={sharedShellMaterials.sideEdge}
          />
        </group>

        <group ref={shellRightPanelRef} position={[1.06, 0, 0]}>
          <mesh
            geometry={geometries.shellPanelX}
            material={sharedShellMaterials.sideSolid}
          />
          <lineSegments
            geometry={geometries.shellPanelXEdges}
            material={sharedShellMaterials.sideEdge}
          />
        </group>
      </group>

      {/* 2. Layer_Frontend */}
      <group ref={layerFrontendRef} name="Layer_Frontend" position={[0, 0.56, 0]}>
        <mesh geometry={geometries.frontendPlate}>
          <meshStandardMaterial
            ref={frontendSolidMatRef}
            color={CORE_COLORS.slateBase}
            emissive={CORE_COLORS.accentCyan}
            emissiveIntensity={0.08}
            metalness={0.35}
            roughness={0.48}
            transparent
            opacity={0.2}
          />
        </mesh>
        <lineSegments geometry={geometries.frontendPlateEdges}>
          <lineBasicMaterial
            ref={frontendEdgeMatRef}
            color={CORE_COLORS.accentCyan}
            transparent
            opacity={0.75}
          />
        </lineSegments>
        <mesh position={[0, 0.15, 0.55]} geometry={geometries.frontendBar}>
          <meshStandardMaterial
            color={CORE_COLORS.slateElevated}
            emissive={CORE_COLORS.accentCyan}
            emissiveIntensity={0.35}
            metalness={0.5}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* 3. Layer_Logic */}
      <group ref={layerLogicRef} name="Layer_Logic" position={[0, 0, 0]}>
        <mesh geometry={geometries.logicPlate}>
          <meshStandardMaterial
            ref={logicSolidMatRef}
            color={CORE_COLORS.slateElevated}
            emissive={CORE_COLORS.accentAmber}
            emissiveIntensity={0.14}
            metalness={0.48}
            roughness={0.4}
            transparent
            opacity={0.2}
          />
        </mesh>
        <lineSegments geometry={geometries.logicPlateEdges}>
          <lineBasicMaterial
            ref={logicEdgeMatRef}
            color={CORE_COLORS.accentAmber}
            transparent
            opacity={0.7}
          />
        </lineSegments>
        <mesh position={[0, 0, 0]} geometry={geometries.logicBus}>
          <meshStandardMaterial
            color={CORE_COLORS.slateDark}
            emissive={CORE_COLORS.accentAmber}
            emissiveIntensity={0.45}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} geometry={geometries.logicBus}>
          <meshStandardMaterial
            color={CORE_COLORS.slateDark}
            emissive={CORE_COLORS.accentAmber}
            emissiveIntensity={0.45}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* 4. Layer_Infra */}
      <group ref={layerInfraRef} name="Layer_Infra" position={[0, -0.58, 0]}>
        <mesh geometry={geometries.infraBlock}>
          <meshStandardMaterial
            ref={infraSolidMatRef}
            color={CORE_COLORS.slateDark}
            emissive={CORE_COLORS.accentCyan}
            emissiveIntensity={0.06}
            metalness={0.55}
            roughness={0.52}
            transparent
            opacity={0.2}
          />
        </mesh>
        <lineSegments geometry={geometries.infraBlockEdges}>
          <lineBasicMaterial
            ref={infraEdgeMatRef}
            color={CORE_COLORS.borderSlate}
            transparent
            opacity={0.65}
          />
        </lineSegments>
        <mesh
          position={[-0.64, -0.22, 0]}
          geometry={geometries.infraFoot}
          material={sharedShellMaterials.cornerRail}
        />
        <mesh
          position={[0.64, -0.22, 0]}
          geometry={geometries.infraFoot}
          material={sharedShellMaterials.cornerRail}
        />
      </group>

      {/* 5. Core_Signal */}
      <group ref={coreSignalRef} name="Core_Signal" position={[0, 0, 0]}>
        <mesh geometry={geometries.coreOcta}>
          <meshStandardMaterial
            ref={coreSolidMatRef}
            color={CORE_COLORS.accentAmber}
            emissive={CORE_COLORS.accentAmber}
            emissiveIntensity={0.35}
            metalness={0.25}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
        <lineSegments geometry={geometries.coreWireEdges}>
          <lineBasicMaterial
            ref={coreWireMatRef}
            color={CORE_COLORS.accentCyan}
            transparent
            opacity={0.75}
          />
        </lineSegments>
        <pointLight
          ref={coreLightRef}
          color={CORE_COLORS.accentAmber}
          intensity={0.9}
          distance={5.5}
          decay={2}
        />
      </group>
    </group>
  );
}
