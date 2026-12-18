import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState, subscribeSandboxInvalidate } from '../../state/scrollStore';
import { computeHeroStageFraming } from './heroStageFraming';
import {
  animateModularCoreFrame,
  CORE_COLORS,
  createModularCorePalette,
  type ModularCoreNodes,
} from './modularCoreFrame';
import {
  createCoreGeometries,
  disposeCoreGeometries,
  FRONTEND_TAB_PLACEMENTS,
  HEX_FLAT_PLACEMENTS,
  LOGIC_COLLAR_PLACEMENTS,
  LOWER_PIN_PLACEMENTS,
  SHELL_SECTOR_ANGLES,
  UPPER_PIN_PLACEMENTS,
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

interface ProceduralMaterials {
  readonly shellArmor: THREE.MeshStandardMaterial;
  readonly shellTrim: THREE.MeshStandardMaterial;
  readonly shellShroudCadWire: THREE.LineBasicMaterial;
  readonly blueprintDeckWire: THREE.LineBasicMaterial;
  readonly guidePinAxesWire: THREE.LineBasicMaterial;
  readonly detailCadWire: THREE.LineBasicMaterial;
  readonly machineDetailEdge: THREE.LineBasicMaterial;
  readonly shellSpineEdge: THREE.LineBasicMaterial;
  readonly shellArmorEdge: THREE.LineBasicMaterial;
  readonly detailEdge: THREE.LineBasicMaterial;
  readonly frontendSolid: THREE.MeshStandardMaterial;
  readonly frontendAccent: THREE.MeshStandardMaterial;
  readonly frontendEdge: THREE.LineBasicMaterial;
  readonly logicSolid: THREE.MeshStandardMaterial;
  readonly logicBus: THREE.MeshStandardMaterial;
  readonly logicEdge: THREE.LineBasicMaterial;
  readonly logicBusEdge: THREE.LineBasicMaterial;
  readonly infraSolid: THREE.MeshStandardMaterial;
  readonly infraAccent: THREE.MeshStandardMaterial;
  readonly infraEdge: THREE.LineBasicMaterial;
  readonly guidePin: THREE.MeshStandardMaterial;
  readonly coreSolid: THREE.MeshStandardMaterial;
  readonly coreGimbal: THREE.MeshStandardMaterial;
  readonly coreCrystalWire: THREE.LineBasicMaterial;
  readonly coreGimbalWire: THREE.LineBasicMaterial;
}

interface ProceduralResources {
  readonly geometries: CoreGeometries;
  readonly materials: ProceduralMaterials;
}

function createSolidPlateMaterial(
  color: string,
  emissive: string,
  metalness: number,
  roughness: number
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: 0,
    metalness,
    roughness,
    transparent: false,
    opacity: 0,
    depthWrite: true,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  mat.visible = false;
  return mat;
}

function createLineEdgeMaterial(color: string, opacity: number): THREE.LineBasicMaterial {
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  mat.visible = opacity > 0.008;
  return mat;
}

function createProceduralResources(): ProceduralResources {
  return {
    geometries: createCoreGeometries(),
    materials: {
      shellArmor: createSolidPlateMaterial(CORE_COLORS.slateBase, CORE_COLORS.accentCyan, 0.5, 0.34),
      shellTrim: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.slateBase, 0.55, 0.32),
      shellShroudCadWire: createLineEdgeMaterial(CORE_COLORS.accentCyan, 0.78),
      blueprintDeckWire: createLineEdgeMaterial(CORE_COLORS.accentCyan, 0.53),
      guidePinAxesWire: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0.62),
      detailCadWire: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      machineDetailEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      shellSpineEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      shellArmorEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      detailEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      frontendSolid: createSolidPlateMaterial(CORE_COLORS.slateBase, CORE_COLORS.accentCyan, 0.42, 0.4),
      frontendAccent: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.accentCyan, 0.52, 0.3),
      frontendEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      logicSolid: createSolidPlateMaterial(CORE_COLORS.slateBase, CORE_COLORS.accentAmber, 0.42, 0.42),
      logicBus: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.accentAmber, 0.5, 0.34),
      logicEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      logicBusEdge: createLineEdgeMaterial(CORE_COLORS.accentAmber, 0),
      infraSolid: createSolidPlateMaterial(CORE_COLORS.slateBase, CORE_COLORS.accentCyan, 0.45, 0.42),
      infraAccent: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.accentCyan, 0.56, 0.34),
      infraEdge: createLineEdgeMaterial(CORE_COLORS.borderSlate, 0),
      guidePin: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.borderSlate, 0.65, 0.26),
      coreSolid: new THREE.MeshStandardMaterial({
        color: CORE_COLORS.accentAmber,
        emissive: CORE_COLORS.accentAmber,
        emissiveIntensity: 0.35,
        metalness: 0.25,
        roughness: 0.22,
        transparent: false,
        opacity: 1,
        depthWrite: true,
        toneMapped: false,
      }),
      coreGimbal: createSolidPlateMaterial(CORE_COLORS.slateElevated, CORE_COLORS.accentAmber, 0.6, 0.28),
      coreCrystalWire: createLineEdgeMaterial(CORE_COLORS.accentAmber, 0.92),
      coreGimbalWire: createLineEdgeMaterial(CORE_COLORS.accentCyan, 0.72),
    },
  };
}

function disposeProceduralResources(resources: ProceduralResources): void {
  disposeCoreGeometries(resources.geometries);
  Object.values(resources.materials).forEach((material) => {
    material.dispose();
  });
}

/**
 * Procedural 3D Hexagonal Modular Precision Core.
 * Locks cleanly into a sealed hexagonal monolith at Explode = 0% and telescopes
 * radially/vertically along 6 offset guide pins when exploded.
 *
 * Strictly preserves the 5-group naming contract with pivot at (0, 0, 0):
 * - Shell_Outer
 * - Layer_Frontend
 * - Layer_Logic
 * - Layer_Infra
 * - Core_Signal
 */
export function ProceduralModularCore({ viewport, reducedMotion }: ModularCoreProps) {
  const { invalidate, size, camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const shellOuterRef = useRef<THREE.Group>(null);
  const shellSector0Ref = useRef<THREE.Group>(null);
  const shellSector1Ref = useRef<THREE.Group>(null);
  const shellSector2Ref = useRef<THREE.Group>(null);
  const frontendWireRef = useRef<THREE.LineSegments>(null);
  const logicWireRef = useRef<THREE.LineSegments>(null);
  const infraWireRef = useRef<THREE.LineSegments>(null);
  const guidePinAxesRef = useRef<THREE.LineSegments>(null);
  const layerFrontendRef = useRef<THREE.Group>(null);
  const layerLogicRef = useRef<THREE.Group>(null);
  const layerInfraRef = useRef<THREE.Group>(null);
  const coreSignalRef = useRef<THREE.Group>(null);
  const coreGimbalRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);

  const sampleRef = useRef(createInterpolatedSceneState());
  const nodesRef = useRef<ModularCoreNodes | null>(null);
  const palette = useMemo(() => createModularCorePalette(), []);

  // StrictMode-safe imperative Three.js resource lifecycle:
  // synchronous on first render, cleanly recreated if React 18 StrictMode replays effects.
  const [resources, setResources] = useState<ProceduralResources>(() =>
    createProceduralResources()
  );
  const disposedRef = useRef(false);
  const { geometries, materials } = resources;

  useLayoutEffect(() => {
    nodesRef.current = {
      root: rootRef.current,
      shellOuter: shellOuterRef.current,
      shellSectors: [shellSector0Ref.current, shellSector1Ref.current, shellSector2Ref.current],
      blueprintDeckWires: [frontendWireRef.current, logicWireRef.current, infraWireRef.current],
      guidePinAxesWire: guidePinAxesRef.current,
      layerFrontend: layerFrontendRef.current,
      layerLogic: layerLogicRef.current,
      layerInfra: layerInfraRef.current,
      coreSignal: coreSignalRef.current,
      coreGimbal: coreGimbalRef.current,
      coreLight: coreLightRef.current,
      shellArmorMat: materials.shellArmor,
      shellTrimMat: materials.shellTrim,
      shellShroudCadWireMat: materials.shellShroudCadWire,
      blueprintDeckWireMat: materials.blueprintDeckWire,
      guidePinAxesWireMat: materials.guidePinAxesWire,
      detailCadWireMat: materials.detailCadWire,
      machineDetailEdgeMat: materials.machineDetailEdge,
      shellSpineEdgeMat: materials.shellSpineEdge,
      shellArmorEdgeMat: materials.shellArmorEdge,
      detailEdgeMat: materials.detailEdge,
      frontendSolidMat: materials.frontendSolid,
      frontendAccentMat: materials.frontendAccent,
      frontendEdgeMat: materials.frontendEdge,
      logicSolidMat: materials.logicSolid,
      logicBusMat: materials.logicBus,
      logicEdgeMat: materials.logicEdge,
      logicBusEdgeMat: materials.logicBusEdge,
      infraSolidMat: materials.infraSolid,
      infraAccentMat: materials.infraAccent,
      infraEdgeMat: materials.infraEdge,
      guidePinMat: materials.guidePin,
      coreSolidMat: materials.coreSolid,
      coreGimbalMat: materials.coreGimbal,
      coreCrystalWireMat: materials.coreCrystalWire,
      coreGimbalWireMat: materials.coreGimbalWire,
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
  }, [materials, viewport, reducedMotion, palette, invalidate]);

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

    // Dynamically fit Chapter 00 wireframe inside HeroSection's active CAD stage reticle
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

  const sectorRefs = [shellSector0Ref, shellSector1Ref, shellSector2Ref] as const;

  return (
    <group ref={rootRef} name="ModularCore_Root" position={[0, 0, 0]}>
      {/* 1. Shell_Outer — 3 interlocking 120° hexagonal armor shrouds (1:1 wireframe & solid) */}
      <group ref={shellOuterRef} name="Shell_Outer" renderOrder={4}>
        {SHELL_SECTOR_ANGLES.map((angle, index) => (
          <group key={index} rotation={[0, angle, 0]}>
            <group ref={sectorRefs[index]}>
              {/* Upper armor hood */}
              <mesh
                position={[0, 0.39, 0]}
                geometry={geometries.shellHood}
                material={materials.shellArmor}
              />
              <lineSegments
                position={[0, 0.39, 0]}
                geometry={geometries.shellHoodEdges}
                material={materials.shellArmorEdge}
              />
              <lineSegments
                position={[0, 0.39, 0]}
                geometry={geometries.shellHoodWire}
                material={materials.shellShroudCadWire}
              />

              {/* Lower armor hood */}
              <mesh
                position={[0, -0.39, 0]}
                geometry={geometries.shellHood}
                material={materials.shellArmor}
              />
              <lineSegments
                position={[0, -0.39, 0]}
                geometry={geometries.shellHoodEdges}
                material={materials.shellArmorEdge}
              />
              <lineSegments
                position={[0, -0.39, 0]}
                geometry={geometries.shellHoodWire}
                material={materials.shellShroudCadWire}
              />

              {/* Vertical structural bridge ribs framing the equatorial core window */}
              <mesh geometry={geometries.shellRibNeg} material={materials.shellTrim} />
              <lineSegments
                geometry={geometries.shellRibNegEdges}
                material={materials.detailEdge}
              />
              <lineSegments
                geometry={geometries.shellRibNegWire}
                material={materials.detailCadWire}
              />
              <mesh geometry={geometries.shellRibPos} material={materials.shellTrim} />
              <lineSegments
                geometry={geometries.shellRibPosEdges}
                material={materials.detailEdge}
              />
              <lineSegments
                geometry={geometries.shellRibPosWire}
                material={materials.detailCadWire}
              />

              {/* External machined spine stiffeners along each sector ridge */}
              <mesh
                position={[1.155, 0.39, 0]}
                geometry={geometries.shellSpineFin}
                material={materials.shellTrim}
              />
              <lineSegments
                position={[1.155, 0.39, 0]}
                geometry={geometries.shellSpineFinEdges}
                material={materials.shellSpineEdge}
              />
              <mesh
                position={[1.155, -0.39, 0]}
                geometry={geometries.shellSpineFin}
                material={materials.shellTrim}
              />
              <lineSegments
                position={[1.155, -0.39, 0]}
                geometry={geometries.shellSpineFinEdges}
                material={materials.shellSpineEdge}
              />
            </group>
          </group>
        ))}
      </group>

      {/* 2. Layer_Frontend — Beveled hex optical deck + stepped bezel crown + 3 upper guide pins */}
      <group ref={layerFrontendRef} name="Layer_Frontend" position={[0, 0.41, 0]} renderOrder={3}>
        <mesh geometry={geometries.frontendDeck} material={materials.frontendSolid} />
        <lineSegments geometry={geometries.frontendDeckEdges} material={materials.frontendEdge} />
        <lineSegments
          ref={frontendWireRef}
          geometry={geometries.frontendDeckWire}
          material={materials.blueprintDeckWire}
        />

        {/* Stepped upper optical crown */}
        <mesh
          position={[0, 0.175, 0]}
          geometry={geometries.frontendCrown}
          material={materials.frontendSolid}
        />
        <lineSegments
          position={[0, 0.175, 0]}
          geometry={geometries.frontendCrownEdges}
          material={materials.detailEdge}
        />
        <lineSegments
          position={[0, 0.175, 0]}
          geometry={geometries.frontendCrownWire}
          material={materials.detailCadWire}
        />

        {/* Recessed cyan optical interface core */}
        <mesh
          position={[0, 0.15, 0]}
          geometry={geometries.frontendLensCore}
          material={materials.frontendAccent}
        />
        <lineSegments
          position={[0, 0.15, 0]}
          geometry={geometries.frontendLensCoreEdges}
          material={materials.detailEdge}
        />
        <lineSegments
          position={[0, 0.15, 0]}
          geometry={geometries.frontendLensCoreWire}
          material={materials.detailCadWire}
        />

        {/* 3 radial crown alignment brackets */}
        {FRONTEND_TAB_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, 0.15, pos.z]} rotation={[0, pos.rotY, 0]}>
            <mesh geometry={geometries.frontendTab} material={materials.frontendAccent} />
            <lineSegments
              geometry={geometries.frontendTabEdges}
              material={materials.machineDetailEdge}
            />
          </group>
        ))}

        {/* 3 telescoping upper mechanical guide pins */}
        {UPPER_PIN_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, -0.44, pos.z]}>
            <mesh geometry={geometries.guidePin} material={materials.guidePin} />
            <lineSegments
              geometry={geometries.guidePinEdges}
              material={materials.machineDetailEdge}
            />
          </group>
        ))}
      </group>

      {/* 3. Layer_Logic — Hollow beveled hex bus chassis framing Core_Signal + 6 guide-pin axis lines */}
      <group ref={layerLogicRef} name="Layer_Logic" position={[0, 0, 0]} renderOrder={2}>
        <mesh geometry={geometries.logicChassis} material={materials.logicSolid} />
        <lineSegments geometry={geometries.logicChassisEdges} material={materials.logicEdge} />
        <lineSegments
          ref={logicWireRef}
          geometry={geometries.logicChassisWire}
          material={materials.blueprintDeckWire}
        />
        <lineSegments
          ref={guidePinAxesRef}
          geometry={geometries.guidePinAxesWire}
          material={materials.guidePinAxesWire}
        />

        {/* 6 recessed amber bus connector ribs along outer hex flats */}
        {HEX_FLAT_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, 0, pos.z]} rotation={[0, pos.rotY, 0]}>
            <mesh geometry={geometries.logicBusRib} material={materials.logicBus} />
            <lineSegments geometry={geometries.logicBusRibEdges} material={materials.logicBusEdge} />
          </group>
        ))}

        {/* 6 receiving alignment bushings for telescoping upper & lower guide pins */}
        {LOGIC_COLLAR_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, 0, pos.z]}>
            <mesh geometry={geometries.logicPinCollar} material={materials.guidePin} />
            <lineSegments
              geometry={geometries.logicPinCollarEdges}
              material={materials.machineDetailEdge}
            />
          </group>
        ))}
      </group>

      {/* 4. Layer_Infra — Heavy beveled hex foundation + heatsink fins + stepped underside ring */}
      <group ref={layerInfraRef} name="Layer_Infra" position={[0, -0.42, 0]} renderOrder={3}>
        <mesh geometry={geometries.infraBase} material={materials.infraSolid} />
        <lineSegments geometry={geometries.infraBaseEdges} material={materials.infraEdge} />
        <lineSegments
          ref={infraWireRef}
          geometry={geometries.infraBaseWire}
          material={materials.blueprintDeckWire}
        />

        {/* 6 peripheral heatsink cooling ribs */}
        {HEX_FLAT_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, 0, pos.z]} rotation={[0, pos.rotY, 0]}>
            <mesh geometry={geometries.infraHeatsinkFin} material={materials.infraAccent} />
            <lineSegments
              geometry={geometries.infraHeatsinkFinEdges}
              material={materials.machineDetailEdge}
            />
          </group>
        ))}

        {/* Stepped hollow hexagonal underside mounting ring & core plate */}
        <mesh
          position={[0, -0.195, 0]}
          geometry={geometries.infraMountRing}
          material={materials.infraAccent}
        />
        <lineSegments
          position={[0, -0.195, 0]}
          geometry={geometries.infraMountRingEdges}
          material={materials.detailEdge}
        />
        <lineSegments
          position={[0, -0.195, 0]}
          geometry={geometries.infraMountRingWire}
          material={materials.detailCadWire}
        />
        <mesh
          position={[0, -0.165, 0]}
          geometry={geometries.infraUndersideCap}
          material={materials.infraSolid}
        />

        {/* 3 telescoping lower mechanical guide pins (offset 60° from upper pins) */}
        {LOWER_PIN_PLACEMENTS.map((pos, index) => (
          <group key={index} position={[pos.x, 0.45, pos.z]}>
            <mesh geometry={geometries.guidePin} material={materials.guidePin} />
            <lineSegments
              geometry={geometries.guidePinEdges}
              material={materials.machineDetailEdge}
            />
          </group>
        ))}
      </group>

      {/* 5. Core_Signal — Sculpted amber signal crystal + counter-rotating hexagonal gimbal */}
      <group ref={coreSignalRef} name="Core_Signal" position={[0, 0, 0]} renderOrder={1}>
        <mesh geometry={geometries.coreCrystal} material={materials.coreSolid} />
        <lineSegments
          geometry={geometries.coreCrystalEdges}
          material={materials.coreCrystalWire}
        />

        <group ref={coreGimbalRef} rotation={[0.3, 0, 0]}>
          <mesh geometry={geometries.coreGimbalRing} material={materials.coreGimbal} />
          <lineSegments
            geometry={geometries.coreGimbalRingEdges}
            material={materials.coreGimbalWire}
          />
        </group>

        <pointLight
          ref={coreLightRef}
          color={CORE_COLORS.accentAmber}
          intensity={0.75}
          distance={3.6}
          decay={2}
        />
      </group>
    </group>
  );
}
