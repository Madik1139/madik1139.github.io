import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState, subscribeSandboxInvalidate } from '../../state/scrollStore';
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
  getSandboxSceneState,
  getStaticReducedMotionState,
  interpolateKeyframes,
  type ViewportTier,
} from './sceneKeyframes';

export interface ModularCoreProps {
  readonly viewport: ViewportTier;
  readonly reducedMotion: boolean;
}

interface ProceduralResources {
  readonly geometries: CoreGeometries;
  readonly sharedShellMaterials: {
    readonly sideSolid: THREE.MeshStandardMaterial;
    readonly cornerRail: THREE.MeshStandardMaterial;
    readonly sideEdge: THREE.LineBasicMaterial;
    readonly logicSolid: THREE.MeshStandardMaterial;
    readonly logicEdge: THREE.LineBasicMaterial;
  };
}

function createProceduralResources(): ProceduralResources {
  return {
    geometries: createCoreGeometries(),
    sharedShellMaterials: {
      sideSolid: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.slateBase,
        emissive: CORE_COLORS.accentCyan,
        emissiveIntensity: 0.06,
        metalness: 0.35,
        roughness: 0.48,
        transparent: true,
        opacity: 0.04,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      cornerRail: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.slateRim,
        emissive: CORE_COLORS.slateBase,
        emissiveIntensity: 0.18,
        metalness: 0.4,
        roughness: 0.42,
        transparent: true,
        opacity: 0.08,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      sideEdge: new THREE.LineBasicMaterial({
        color: CORE_COLORS.borderSlate,
        transparent: true,
        opacity: 0.55,
      }),
      logicSolid: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.slateBase,
        emissive: CORE_COLORS.accentAmber,
        emissiveIntensity: 0.02,
        metalness: 0.24,
        roughness: 0.64,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      logicEdge: new THREE.LineBasicMaterial({
        color: CORE_COLORS.accentAmber,
        transparent: true,
        opacity: 0.72,
      }),
    },
  };
}

function disposeProceduralResources(resources: ProceduralResources): void {
  disposeCoreGeometries(resources.geometries);
  resources.sharedShellMaterials.sideSolid.dispose();
  resources.sharedShellMaterials.cornerRail.dispose();
  resources.sharedShellMaterials.sideEdge.dispose();
  resources.sharedShellMaterials.logicSolid.dispose();
  resources.sharedShellMaterials.logicEdge.dispose();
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
export function ProceduralModularCore({ viewport, reducedMotion }: ModularCoreProps) {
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
  const frontendBarMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const frontendEdgeMatRef = useRef<THREE.LineBasicMaterial>(null);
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
      frontendBarMat: frontendBarMatRef.current,
      frontendEdgeMat: frontendEdgeMatRef.current,
      logicSolidMat: sharedShellMaterials.logicSolid,
      logicEdgeMat: sharedShellMaterials.logicEdge,
      infraSolidMat: infraSolidMatRef.current,
      infraEdgeMat: infraEdgeMatRef.current,
      coreSolidMat: coreSolidMatRef.current,
      coreWireMat: coreWireMatRef.current,
    };

    if (reducedMotion && nodesRef.current) {
      const staticSample = getStaticReducedMotionState(viewport, sampleRef.current);
      animateModularCoreFrame(
        nodesRef.current,
        palette,
        staticSample,
        0,
        0.016,
        viewport !== 'desktop',
        true
      );
      invalidate();
    }

    return () => {
      nodesRef.current = null;
    };
  }, [sharedShellMaterials, viewport, reducedMotion, palette, invalidate]);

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

  useEffect(() => {
    if (!reducedMotion) return;
    return subscribeSandboxInvalidate(() => {
      const nodes = nodesRef.current;
      if (!nodes) return;
      const sample = scrollState.sandbox.active
        ? getSandboxSceneState(
            viewport,
            scrollState.sandbox.explodeFactor,
            scrollState.sandbox.wireframe,
            sampleRef.current
          )
        : getStaticReducedMotionState(viewport, sampleRef.current);
      animateModularCoreFrame(
        nodes,
        palette,
        sample,
        0,
        0.016,
        viewport !== 'desktop',
        true
      );
      invalidate();
    });
  }, [viewport, reducedMotion, palette, invalidate]);

  useFrame((state, delta) => {
    const nodes = nodesRef.current;
    if (!nodes) return;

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

    animateModularCoreFrame(
      nodes,
      palette,
      sample,
      state.clock.getElapsedTime(),
      dt,
      viewport !== 'desktop',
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

        <group ref={shellLeftPanelRef} position={[-1.13, 0, 0]}>
          <mesh
            geometry={geometries.shellPanelX}
            material={sharedShellMaterials.sideSolid}
          />
          <lineSegments
            geometry={geometries.shellPanelXEdges}
            material={sharedShellMaterials.sideEdge}
          />
        </group>

        <group ref={shellRightPanelRef} position={[1.13, 0, 0]}>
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
            emissiveIntensity={0.02}
            metalness={0.24}
            roughness={0.64}
            transparent
            opacity={0.08}
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
        <lineSegments geometry={geometries.frontendPlateEdges}>
          <lineBasicMaterial
            ref={frontendEdgeMatRef}
            color={CORE_COLORS.accentCyan}
            transparent
            opacity={0.78}
          />
        </lineSegments>
        <mesh position={[0, 0.132, 0.54]} geometry={geometries.frontendBar}>
          <meshStandardMaterial
            ref={frontendBarMatRef}
            color={CORE_COLORS.slateRim}
            emissive={CORE_COLORS.accentCyan}
            emissiveIntensity={0.12}
            metalness={0.45}
            roughness={0.36}
            transparent
            opacity={0.12}
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
        <lineSegments
          position={[0, 0.132, 0.54]}
          geometry={geometries.frontendBarEdges}
          material={sharedShellMaterials.sideEdge}
        />
      </group>

      {/* 3. Layer_Logic (Seamless hollow precision chassis framing Core_Signal) */}
      <group ref={layerLogicRef} name="Layer_Logic" position={[0, 0, 0]}>
        <mesh
          geometry={geometries.logicChassis}
          material={sharedShellMaterials.logicSolid}
        />
        <lineSegments
          geometry={geometries.logicOuterEdges}
          material={sharedShellMaterials.logicEdge}
        />
        <lineSegments
          geometry={geometries.logicInnerEdges}
          material={sharedShellMaterials.logicEdge}
        />
      </group>

      {/* 4. Layer_Infra */}
      <group ref={layerInfraRef} name="Layer_Infra" position={[0, -0.58, 0]}>
        <mesh geometry={geometries.infraBlock}>
          <meshStandardMaterial
            ref={infraSolidMatRef}
            color={CORE_COLORS.slateBase}
            emissive={CORE_COLORS.accentCyan}
            emissiveIntensity={0.02}
            metalness={0.26}
            roughness={0.66}
            transparent
            opacity={0.08}
            depthWrite={false}
            polygonOffset
            polygonOffsetFactor={1}
            polygonOffsetUnits={1}
          />
        </mesh>
        <lineSegments geometry={geometries.infraBlockEdges}>
          <lineBasicMaterial
            ref={infraEdgeMatRef}
            color={CORE_COLORS.borderSlate}
            transparent
            opacity={0.7}
          />
        </lineSegments>
        <mesh
          position={[-0.64, -0.195, 0]}
          geometry={geometries.infraFoot}
          material={sharedShellMaterials.cornerRail}
        />
        <mesh
          position={[0.64, -0.195, 0]}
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
            transparent
            opacity={0.25}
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
          intensity={0.75}
          distance={3.2}
          decay={2}
        />
      </group>
    </group>
  );
}
