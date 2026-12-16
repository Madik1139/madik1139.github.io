import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import type { InterpolatedSceneState } from './sceneKeyframes';

// Strict DESIGN_SYSTEM.md palette (Zero purple/neon slop)
export const CORE_COLORS = {
  slateBase: '#1E293B',
  slateDark: '#1E293B',
  slateElevated: '#273549',
  slateRim: '#273549',
  accentAmber: '#F59E0B',
  accentCyan: '#38BDF8',
  borderSlate: '#94A3B8',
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
  readonly frontendBarMat: THREE.MeshStandardMaterial | null;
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

function dampOrSnap(
  current: number,
  target: number,
  lambda: number,
  dt: number,
  snap: boolean
): number {
  return snap ? target : THREE.MathUtils.damp(current, target, lambda, dt);
}

function lerpOrSnapColor(
  color: THREE.Color,
  target: THREE.Color,
  rate: number,
  dt: number,
  snap: boolean
): void {
  if (snap) {
    color.copy(target);
  } else {
    color.lerp(target, Math.min(1, dt * rate));
  }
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
  dt: number,
  snap: boolean
): void {
  if (!solidMat || !edgeMat) return;

  solidMat.opacity = dampOrSnap(
    solidMat.opacity,
    Math.max(0.06, solidOpacity),
    dampFactor,
    dt,
    snap
  );
  solidMat.depthWrite = solidMat.opacity > 0.72;
  solidMat.emissiveIntensity = dampOrSnap(
    solidMat.emissiveIntensity,
    active ? activeEmissive : idleEmissive,
    8,
    dt,
    snap
  );
  lerpOrSnapColor(edgeMat.color, active ? activeColor : idleColor, 8, dt, snap);
  edgeMat.opacity = dampOrSnap(
    edgeMat.opacity,
    active ? 1.0 : Math.max(0.45, wireOpacity),
    8,
    dt,
    snap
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

  const dampFactor = 5.5;
  const snap = reducedMotion;
  const isSandbox = scrollState.sandbox.active;
  const pointerScale = isMobile || reducedMotion || isSandbox ? 0 : 1;

  // 1. Root transform + cursor-responsive tilt (paused during manual Sandbox inspection)
  root.position.x = dampOrSnap(root.position.x, sample.objectOffsetX, dampFactor, dt, snap);
  const idleFloatY = reducedMotion || isSandbox ? 0 : Math.sin(elapsed * 1.1) * 0.04;
  root.position.y = dampOrSnap(
    root.position.y,
    sample.objectOffsetY + idleFloatY,
    dampFactor,
    dt,
    snap
  );
  root.scale.setScalar(dampOrSnap(root.scale.x, sample.objectScale, dampFactor, dt, snap));

  const targetRotY =
    sample.baseRotationY +
    scrollState.pointer.x * 0.24 * pointerScale +
    (reducedMotion || isSandbox ? 0 : Math.sin(elapsed * 0.35) * 0.04);
  const targetRotX = sample.baseRotationX - scrollState.pointer.y * 0.16 * pointerScale;
  root.rotation.y = dampOrSnap(root.rotation.y, targetRotY, dampFactor, dt, snap);
  root.rotation.x = dampOrSnap(root.rotation.x, targetRotX, dampFactor, dt, snap);

  // 2. Exploded view plate separation & Shell_Outer expansion
  const explode = sample.explodeFactor;
  if (nodes.layerFrontend) {
    nodes.layerFrontend.position.y = dampOrSnap(
      nodes.layerFrontend.position.y,
      0.56 + explode * 0.5,
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.layerLogic) {
    nodes.layerLogic.position.y = dampOrSnap(nodes.layerLogic.position.y, 0, dampFactor, dt, snap);
  }
  if (nodes.layerInfra) {
    nodes.layerInfra.position.y = dampOrSnap(
      nodes.layerInfra.position.y,
      -0.58 - explode * 0.5,
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.shellOuter) {
    nodes.shellOuter.scale.setScalar(
      dampOrSnap(nodes.shellOuter.scale.x, 1.0 + explode * 0.12, dampFactor, dt, snap)
    );
  }
  if (nodes.shellLeftPanel && nodes.shellRightPanel) {
    const panelOffset = 1.13 + explode * 0.34;
    nodes.shellLeftPanel.position.x = dampOrSnap(
      nodes.shellLeftPanel.position.x,
      -panelOffset,
      dampFactor,
      dt,
      snap
    );
    nodes.shellRightPanel.position.x = dampOrSnap(
      nodes.shellRightPanel.position.x,
      panelOffset,
      dampFactor,
      dt,
      snap
    );
  }

  // 3. Pure wireframe (Ch 00 / Sandbox WIREFRAME) -> Matte dark slate solid blend
  const sandboxHighlight = isSandbox ? scrollState.sandbox.highlightedLayer : 'all';
  const isSandboxCoreFocused = isSandbox && sandboxHighlight === 'core';
  const isSandboxPlateFocused =
    isSandbox && sandboxHighlight !== 'all' && sandboxHighlight !== 'core';

  const solidFactor = 1 - sample.wireframeBlend;
  const solidVisibility = (0.06 + solidFactor * 0.88) * sample.sceneDim;
  const wireVisibility = (0.42 + sample.wireframeBlend * 0.48) * Math.max(0.55, sample.sceneDim);
  const shellFocusScale = isSandboxCoreFocused ? 0.42 : 1.0;

  if (nodes.shellSolidMat) {
    nodes.shellSolidMat.opacity = dampOrSnap(
      nodes.shellSolidMat.opacity,
      (0.03 + solidFactor * 0.35) * sample.sceneDim * shellFocusScale,
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.shellRailMat) {
    nodes.shellRailMat.opacity = dampOrSnap(
      nodes.shellRailMat.opacity,
      (0.08 + solidFactor * 0.84) * sample.sceneDim * shellFocusScale,
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.shellWireMat) {
    nodes.shellWireMat.opacity = dampOrSnap(
      nodes.shellWireMat.opacity,
      wireVisibility * (isSandboxCoreFocused ? 0.45 : 1.0),
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.shellSideEdgeMat) {
    nodes.shellSideEdgeMat.opacity = dampOrSnap(
      nodes.shellSideEdgeMat.opacity,
      wireVisibility * 0.72 * (isSandboxCoreFocused ? 0.45 : 1.0),
      dampFactor,
      dt,
      snap
    );
  }

  // 4. Skill category hover/focus & Sandbox layer highlights
  const activeHighlight = isSandbox
    ? sandboxHighlight
    : reducedMotion
      ? 'none'
      : scrollState.highlightedLayer;
  const frontendActive = activeHighlight === 'frontend';
  const logicActive = activeHighlight === 'logic';
  const infraActive = activeHighlight === 'infra';

  const dimPlateSolid = (active: boolean): number => {
    if (isSandboxCoreFocused) return solidVisibility * 0.34;
    if (isSandboxPlateFocused && !active) return solidVisibility * 0.5;
    return solidVisibility;
  };
  const dimPlateWire = (active: boolean): number => {
    if (isSandboxCoreFocused) return wireVisibility * 0.4;
    if (isSandboxPlateFocused && !active) return wireVisibility * 0.55;
    return wireVisibility;
  };

  updateLayerMaterials(
    nodes.frontendSolidMat,
    nodes.frontendEdgeMat,
    frontendActive,
    palette.cyan,
    palette.slateBorder,
    dimPlateSolid(frontendActive),
    dimPlateWire(frontendActive),
    0.025 * solidFactor,
    isSandbox ? 0.56 : 0.42,
    dampFactor,
    dt,
    snap
  );
  if (nodes.frontendBarMat) {
    nodes.frontendBarMat.opacity = dampOrSnap(
      nodes.frontendBarMat.opacity,
      (0.1 + solidFactor * 0.85) * sample.sceneDim * (isSandboxCoreFocused ? 0.36 : isSandboxPlateFocused && !frontendActive ? 0.52 : 1),
      dampFactor,
      dt,
      snap
    );
    nodes.frontendBarMat.emissiveIntensity = dampOrSnap(
      nodes.frontendBarMat.emissiveIntensity,
      frontendActive ? 0.62 : 0.06 * solidFactor + 0.02,
      8,
      dt,
      snap
    );
  }
  updateLayerMaterials(
    nodes.logicSolidMat,
    nodes.logicEdgeMat,
    logicActive,
    palette.amber,
    palette.slateBorder,
    dimPlateSolid(logicActive),
    dimPlateWire(logicActive),
    0.03 * solidFactor,
    isSandbox ? 0.6 : 0.48,
    dampFactor,
    dt,
    snap
  );
  updateLayerMaterials(
    nodes.infraSolidMat,
    nodes.infraEdgeMat,
    infraActive,
    palette.cyan,
    palette.slateBorder,
    dimPlateSolid(infraActive),
    dimPlateWire(infraActive),
    0.025 * solidFactor,
    isSandbox ? 0.56 : 0.42,
    dampFactor,
    dt,
    snap
  );

  // 5. Core_Signal emissive ramp & Chapter 04 activeProjectAccent color blend
  palette.projectScratch.set(scrollState.activeProjectAccent);
  palette.blendedCore
    .copy(palette.amber)
    .lerp(palette.projectScratch, sample.projectAccentWeight);

  const effectiveCoreEmissive = isSandboxCoreFocused
    ? 2.45
    : isSandboxPlateFocused
      ? sample.coreEmissive * 0.65
      : sample.coreEmissive;

  if (nodes.coreSignal) {
    if (reducedMotion) {
      nodes.coreSignal.rotation.set(0, 0.35, 0);
    } else {
      nodes.coreSignal.rotation.y += dt * (isSandboxCoreFocused ? 0.85 : 0.45);
      nodes.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.12;
    }
  }
  if (nodes.coreSolidMat) {
    lerpOrSnapColor(nodes.coreSolidMat.color, palette.blendedCore, 6, dt, snap);
    lerpOrSnapColor(nodes.coreSolidMat.emissive, palette.blendedCore, 6, dt, snap);
    nodes.coreSolidMat.opacity = dampOrSnap(
      nodes.coreSolidMat.opacity,
      isSandboxCoreFocused ? 1.0 : (0.24 + solidFactor * 0.76) * Math.max(0.55, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
    nodes.coreSolidMat.emissiveIntensity = dampOrSnap(
      nodes.coreSolidMat.emissiveIntensity,
      effectiveCoreEmissive * Math.max(0.6, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.coreWireMat) {
    lerpOrSnapColor(
      nodes.coreWireMat.color,
      isSandboxCoreFocused
        ? palette.amber
        : sample.projectAccentWeight > 0.2
          ? palette.blendedCore
          : palette.cyan,
      6,
      dt,
      snap
    );
    nodes.coreWireMat.opacity = dampOrSnap(
      nodes.coreWireMat.opacity,
      isSandboxCoreFocused
        ? 1.0
        : (0.5 + sample.wireframeBlend * 0.35) * Math.max(0.5, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.coreLight) {
    lerpOrSnapColor(nodes.coreLight.color, palette.blendedCore, 6, dt, snap);
    nodes.coreLight.intensity = dampOrSnap(
      nodes.coreLight.intensity,
      effectiveCoreEmissive * 1.4 * sample.sceneDim,
      dampFactor,
      dt,
      snap
    );
  }
}
