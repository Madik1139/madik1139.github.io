import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import type { InterpolatedSceneState } from './sceneKeyframes';

// Strict DESIGN_SYSTEM.md palette (Zero purple/neon slop)
export const CORE_COLORS = {
  slateBase: '#1E293B',
  slateDark: '#0F172A',
  slateElevated: '#273549',
  accentAmber: '#F59E0B',
  accentCyan: '#38BDF8',
  borderSlate: '#64748B',
} as const;

export interface ModularCorePalette {
  readonly amber: THREE.Color;
  readonly cyan: THREE.Color;
  readonly slateBorder: THREE.Color;
  readonly projectScratch: THREE.Color;
  readonly blendedCore: THREE.Color;
}

export interface ModularCoreNodes {
  readonly root: THREE.Group | null;
  readonly shellOuter: THREE.Group | null;
  readonly shellLeftPanel: THREE.Group | null;
  readonly shellRightPanel: THREE.Group | null;
  readonly layerFrontend: THREE.Group | null;
  readonly layerLogic: THREE.Group | null;
  readonly layerInfra: THREE.Group | null;
  readonly coreSignal: THREE.Group | null;
  readonly coreLight: THREE.PointLight | null;
  readonly shellSolidMat: THREE.MeshStandardMaterial | null;
  readonly shellRailMat: THREE.MeshStandardMaterial | null;
  readonly shellWireMat: THREE.LineBasicMaterial | null;
  readonly shellSideEdgeMat: THREE.LineBasicMaterial | null;
  readonly frontendSolidMat: THREE.MeshStandardMaterial | null;
  readonly frontendEdgeMat: THREE.LineBasicMaterial | null;
  readonly logicSolidMat: THREE.MeshStandardMaterial | null;
  readonly logicEdgeMat: THREE.LineBasicMaterial | null;
  readonly infraSolidMat: THREE.MeshStandardMaterial | null;
  readonly infraEdgeMat: THREE.LineBasicMaterial | null;
  readonly coreSolidMat: THREE.MeshStandardMaterial | null;
  readonly coreWireMat: THREE.LineBasicMaterial | null;
}

export function createModularCorePalette(): ModularCorePalette {
  return {
    amber: new THREE.Color(CORE_COLORS.accentAmber),
    cyan: new THREE.Color(CORE_COLORS.accentCyan),
    slateBorder: new THREE.Color(CORE_COLORS.borderSlate),
    projectScratch: new THREE.Color(CORE_COLORS.accentAmber),
    blendedCore: new THREE.Color(CORE_COLORS.accentAmber),
  };
}

function updateLayerMaterials(
  solidMat: THREE.MeshStandardMaterial | null,
  edgeMat: THREE.LineBasicMaterial | null,
  active: boolean,
  activeColor: THREE.Color,
  idleColor: THREE.Color,
  solidOpacity: number,
  wireOpacity: number,
  idleEmissive: number,
  activeEmissive: number,
  dampFactor: number,
  dt: number
): void {
  if (!solidMat || !edgeMat) return;

  solidMat.opacity = THREE.MathUtils.damp(
    solidMat.opacity,
    Math.max(0.14, solidOpacity),
    dampFactor,
    dt
  );
  solidMat.emissiveIntensity = THREE.MathUtils.damp(
    solidMat.emissiveIntensity,
    active ? activeEmissive : idleEmissive,
    8,
    dt
  );
  edgeMat.color.lerp(active ? activeColor : idleColor, Math.min(1, dt * 8));
  edgeMat.opacity = THREE.MathUtils.damp(
    edgeMat.opacity,
    active ? 1.0 : Math.max(0.35, wireOpacity),
    8,
    dt
  );
}

/**
 * Pure per-frame imperative updater called inside R3F useFrame.
 * Reads scrollState directly and mutates Three.js transforms/materials with zero React re-renders.
 */
export function animateModularCoreFrame(
  nodes: ModularCoreNodes,
  palette: ModularCorePalette,
  sample: InterpolatedSceneState,
  elapsed: number,
  dt: number,
  isMobile: boolean,
  reducedMotion: boolean
): void {
  const { root } = nodes;
  if (!root) return;

  const dampFactor = reducedMotion ? 20 : 5.5;
  const pointerScale = isMobile || reducedMotion ? 0 : 1;

  // 1. Root transform + cursor-responsive tilt
  root.position.x = THREE.MathUtils.damp(root.position.x, sample.objectOffsetX, dampFactor, dt);
  const idleFloatY = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.04;
  root.position.y = THREE.MathUtils.damp(
    root.position.y,
    sample.objectOffsetY + idleFloatY,
    dampFactor,
    dt
  );
  root.scale.setScalar(THREE.MathUtils.damp(root.scale.x, sample.objectScale, dampFactor, dt));

  const targetRotY =
    sample.baseRotationY +
    scrollState.pointer.x * 0.24 * pointerScale +
    (reducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.04);
  const targetRotX = sample.baseRotationX - scrollState.pointer.y * 0.16 * pointerScale;
  root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, dampFactor, dt);
  root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, dampFactor, dt);

  // 2. Exploded view plate separation & Shell_Outer expansion
  const explode = sample.explodeFactor;
  if (nodes.layerFrontend) {
    nodes.layerFrontend.position.y = THREE.MathUtils.damp(
      nodes.layerFrontend.position.y,
      0.56 + explode * 0.62,
      dampFactor,
      dt
    );
  }
  if (nodes.layerLogic) {
    nodes.layerLogic.position.y = THREE.MathUtils.damp(
      nodes.layerLogic.position.y,
      0,
      dampFactor,
      dt
    );
  }
  if (nodes.layerInfra) {
    nodes.layerInfra.position.y = THREE.MathUtils.damp(
      nodes.layerInfra.position.y,
      -0.58 - explode * 0.62,
      dampFactor,
      dt
    );
  }
  if (nodes.shellOuter) {
    nodes.shellOuter.scale.setScalar(
      THREE.MathUtils.damp(nodes.shellOuter.scale.x, 1.0 + explode * 0.14, dampFactor, dt)
    );
  }
  if (nodes.shellLeftPanel && nodes.shellRightPanel) {
    const panelOffset = 1.06 + explode * 0.42;
    nodes.shellLeftPanel.position.x = THREE.MathUtils.damp(
      nodes.shellLeftPanel.position.x,
      -panelOffset,
      dampFactor,
      dt
    );
    nodes.shellRightPanel.position.x = THREE.MathUtils.damp(
      nodes.shellRightPanel.position.x,
      panelOffset,
      dampFactor,
      dt
    );
  }

  // 3. Wireframe -> Matte dark solid blend + uniform sceneDim across Shell_Outer
  const solidVisibility = (1 - sample.wireframeBlend * 0.88) * sample.sceneDim;
  const wireVisibility = (0.24 + sample.wireframeBlend * 0.66) * Math.max(0.45, sample.sceneDim);

  if (nodes.shellSolidMat) {
    nodes.shellSolidMat.opacity = THREE.MathUtils.damp(
      nodes.shellSolidMat.opacity,
      Math.max(0.08, solidVisibility * 0.86),
      dampFactor,
      dt
    );
  }
  if (nodes.shellRailMat) {
    nodes.shellRailMat.opacity = THREE.MathUtils.damp(
      nodes.shellRailMat.opacity,
      Math.max(0.28, sample.sceneDim),
      dampFactor,
      dt
    );
  }
  if (nodes.shellWireMat) {
    nodes.shellWireMat.opacity = THREE.MathUtils.damp(
      nodes.shellWireMat.opacity,
      wireVisibility,
      dampFactor,
      dt
    );
  }
  if (nodes.shellSideEdgeMat) {
    nodes.shellSideEdgeMat.opacity = THREE.MathUtils.damp(
      nodes.shellSideEdgeMat.opacity,
      wireVisibility * 0.65,
      dampFactor,
      dt
    );
  }

  // 4. Skill category hover/focus highlights
  const highlight = scrollState.highlightedLayer;
  updateLayerMaterials(
    nodes.frontendSolidMat,
    nodes.frontendEdgeMat,
    highlight === 'frontend',
    palette.cyan,
    palette.slateBorder,
    solidVisibility,
    wireVisibility,
    0.08,
    0.95,
    dampFactor,
    dt
  );
  updateLayerMaterials(
    nodes.logicSolidMat,
    nodes.logicEdgeMat,
    highlight === 'logic',
    palette.amber,
    palette.slateBorder,
    solidVisibility,
    wireVisibility,
    0.14,
    1.05,
    dampFactor,
    dt
  );
  updateLayerMaterials(
    nodes.infraSolidMat,
    nodes.infraEdgeMat,
    highlight === 'infra',
    palette.cyan,
    palette.slateBorder,
    solidVisibility,
    wireVisibility,
    0.06,
    0.95,
    dampFactor,
    dt
  );

  // 5. Core_Signal emissive ramp & Chapter 04 activeProjectAccent color blend
  palette.projectScratch.set(scrollState.activeProjectAccent);
  palette.blendedCore
    .copy(palette.amber)
    .lerp(palette.projectScratch, sample.projectAccentWeight);

  if (nodes.coreSignal && !reducedMotion) {
    nodes.coreSignal.rotation.y += dt * 0.45;
    nodes.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.12;
  }
  if (nodes.coreSolidMat) {
    nodes.coreSolidMat.color.lerp(palette.blendedCore, Math.min(1, dt * 6));
    nodes.coreSolidMat.emissive.lerp(palette.blendedCore, Math.min(1, dt * 6));
    nodes.coreSolidMat.emissiveIntensity = THREE.MathUtils.damp(
      nodes.coreSolidMat.emissiveIntensity,
      sample.coreEmissive * Math.max(0.65, sample.sceneDim),
      dampFactor,
      dt
    );
  }
  if (nodes.coreWireMat) {
    nodes.coreWireMat.color.lerp(
      sample.projectAccentWeight > 0.2 ? palette.blendedCore : palette.cyan,
      Math.min(1, dt * 6)
    );
    nodes.coreWireMat.opacity = THREE.MathUtils.damp(
      nodes.coreWireMat.opacity,
      (0.5 + sample.wireframeBlend * 0.35) * Math.max(0.5, sample.sceneDim),
      dampFactor,
      dt
    );
  }
  if (nodes.coreLight) {
    nodes.coreLight.color.lerp(palette.blendedCore, Math.min(1, dt * 6));
    nodes.coreLight.intensity = THREE.MathUtils.damp(
      nodes.coreLight.intensity,
      sample.coreEmissive * 2.1 * sample.sceneDim,
      dampFactor,
      dt
    );
  }
}
