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
  readonly slateBase: THREE.Color;
  readonly slateElevated: THREE.Color;
  readonly slateDimmed: THREE.Color;
  readonly canvasDark: THREE.Color;
  readonly projectScratch: THREE.Color;
  readonly blendedCore: THREE.Color;
  readonly surfaceScratch: THREE.Color;
  readonly lineScratch: THREE.Color;
  currentSolidFactor: number;
  hasInitializedSolidFactor: boolean;
}

export interface ModularCoreNodes {
  readonly root: THREE.Group | null;
  readonly shellOuter: THREE.Group | null;
  readonly shellSectors: readonly [
    THREE.Group | null,
    THREE.Group | null,
    THREE.Group | null,
  ];
  readonly blueprintDeckWires: readonly [
    THREE.Object3D | null,
    THREE.Object3D | null,
    THREE.Object3D | null,
  ];
  readonly guidePinAxesWire: THREE.Object3D | null;
  readonly layerFrontend: THREE.Group | null;
  readonly layerLogic: THREE.Group | null;
  readonly layerInfra: THREE.Group | null;
  readonly coreSignal: THREE.Group | null;
  readonly coreGimbal: THREE.Group | null;
  readonly coreLight: THREE.PointLight | null;
  readonly shellArmorMat: THREE.MeshStandardMaterial | null;
  readonly shellTrimMat: THREE.MeshStandardMaterial | null;
  readonly shellShroudCadWireMat: THREE.LineBasicMaterial | null;
  readonly blueprintDeckWireMat: THREE.LineBasicMaterial | null;
  readonly guidePinAxesWireMat: THREE.LineBasicMaterial | null;
  readonly detailCadWireMat: THREE.LineBasicMaterial | null;
  readonly machineDetailEdgeMat: THREE.LineBasicMaterial | null;
  readonly shellSpineEdgeMat: THREE.LineBasicMaterial | null;
  readonly shellArmorEdgeMat: THREE.LineBasicMaterial | null;
  readonly detailEdgeMat: THREE.LineBasicMaterial | null;
  readonly frontendSolidMat: THREE.MeshStandardMaterial | null;
  readonly frontendAccentMat: THREE.MeshStandardMaterial | null;
  readonly frontendEdgeMat: THREE.LineBasicMaterial | null;
  readonly logicSolidMat: THREE.MeshStandardMaterial | null;
  readonly logicBusMat: THREE.MeshStandardMaterial | null;
  readonly logicEdgeMat: THREE.LineBasicMaterial | null;
  readonly logicBusEdgeMat: THREE.LineBasicMaterial | null;
  readonly infraSolidMat: THREE.MeshStandardMaterial | null;
  readonly infraAccentMat: THREE.MeshStandardMaterial | null;
  readonly infraEdgeMat: THREE.LineBasicMaterial | null;
  readonly guidePinMat: THREE.MeshStandardMaterial | null;
  readonly coreSolidMat: THREE.MeshStandardMaterial | null;
  readonly coreGimbalMat: THREE.MeshStandardMaterial | null;
  readonly coreCrystalWireMat: THREE.LineBasicMaterial | null;
  readonly coreGimbalWireMat: THREE.LineBasicMaterial | null;
}

export function createModularCorePalette(): ModularCorePalette {
  return {
    amber: new THREE.Color(CORE_COLORS.accentAmber),
    cyan: new THREE.Color(CORE_COLORS.accentCyan),
    slateBorder: new THREE.Color(CORE_COLORS.borderSlate),
    slateBase: new THREE.Color(CORE_COLORS.slateBase),
    slateElevated: new THREE.Color(CORE_COLORS.slateElevated),
    slateDimmed: new THREE.Color('#131C2E'),
    canvasDark: new THREE.Color('#0F172A'),
    projectScratch: new THREE.Color(CORE_COLORS.accentAmber),
    blendedCore: new THREE.Color(CORE_COLORS.accentAmber),
    surfaceScratch: new THREE.Color(CORE_COLORS.slateBase),
    lineScratch: new THREE.Color(CORE_COLORS.accentCyan),
    currentSolidFactor: 0,
    hasInitializedSolidFactor: false,
  };
}

function dampOrSnap(
  current: number,
  target: number,
  lambda: number,
  dt: number,
  snap: boolean
): number {
  if (snap) return target;
  const next = THREE.MathUtils.damp(current, target, lambda, dt);
  if (Math.abs(next - target) < 0.002) {
    return target;
  }
  return next;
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

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function updateSolidSurfaceMaterial(
  mat: THREE.MeshStandardMaterial | null,
  targetOpacity: number,
  targetColor: THREE.Color,
  targetEmissiveIntensity: number,
  palette: ModularCorePalette,
  opacityDamp: number,
  dt: number,
  snap: boolean
): void {
  if (!mat) return;

  const nextOpacity = dampOrSnap(mat.opacity, targetOpacity, opacityDamp, dt, snap);
  const isOpaque = nextOpacity >= 0.985;
  mat.opacity = isOpaque ? 1.0 : nextOpacity;
  mat.visible = mat.opacity > 0.005;
  mat.transparent = !isOpaque;
  mat.depthWrite = isOpaque;

  const shadeT = smoothstep01(mat.opacity);
  palette.surfaceScratch.copy(palette.canvasDark).lerp(targetColor, 0.25 + shadeT * 0.75);
  lerpOrSnapColor(mat.color, palette.surfaceScratch, 10, dt, snap);
  mat.envMapIntensity = shadeT * shadeT;
  mat.emissiveIntensity = dampOrSnap(mat.emissiveIntensity, targetEmissiveIntensity, 8, dt, snap);
}

function updateLineMaterial(
  mat: THREE.LineBasicMaterial | null,
  targetColor: THREE.Color,
  targetOpacity: number,
  dampFactor: number,
  dt: number,
  snap: boolean
): void {
  if (!mat) return;
  lerpOrSnapColor(mat.color, targetColor, 8, dt, snap);
  mat.opacity = dampOrSnap(mat.opacity, targetOpacity, dampFactor, dt, snap);
  mat.visible = mat.opacity > 0.006;
}

function updateLayerMaterials(
  solidMat: THREE.MeshStandardMaterial | null,
  edgeMat: THREE.LineBasicMaterial | null,
  active: boolean,
  dimmed: boolean,
  activeColor: THREE.Color,
  palette: ModularCorePalette,
  solidOpacity: number,
  wireOpacity: number,
  idleEmissive: number,
  activeEmissive: number,
  opacityDamp: number,
  dt: number,
  snap: boolean
): void {
  updateSolidSurfaceMaterial(
    solidMat,
    solidOpacity,
    dimmed ? palette.slateDimmed : palette.slateBase,
    active ? activeEmissive : dimmed ? 0 : idleEmissive,
    palette,
    opacityDamp,
    dt,
    snap
  );
  updateLineMaterial(
    edgeMat,
    active ? activeColor : palette.slateBorder,
    active ? 1.0 : dimmed ? Math.min(0.18, wireOpacity) : wireOpacity,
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

  // 2. Sealed Hexagonal Stack -> Vertical Exploded View + Radial Shroud Clearance
  const explode = sample.explodeFactor;

  if (nodes.layerFrontend) {
    nodes.layerFrontend.position.y = dampOrSnap(
      nodes.layerFrontend.position.y,
      0.41 + explode * 0.52,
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
      -0.42 - explode * 0.52,
      dampFactor,
      dt,
      snap
    );
  }
  if (nodes.guidePinAxesWire) {
    nodes.guidePinAxesWire.scale.y = dampOrSnap(
      nodes.guidePinAxesWire.scale.y,
      1.0 + explode * 0.98,
      dampFactor,
      dt,
      snap
    );
  }

  // 3 interlocking hexagonal armor shrouds slide radially outward along their local +X bisectors
  const radialTravel = explode * 0.44;
  for (let i = 0; i < nodes.shellSectors.length; i++) {
    const sector = nodes.shellSectors[i];
    if (sector) {
      sector.position.x = dampOrSnap(sector.position.x, radialTravel, dampFactor, dt, snap);
    }
  }

  // 3. Progressive Multi-Tone CAD Wireframe (Ch 00 Macro -> Ch 01 Detailed CAD) -> 100% Matte Dark Solid (Ch 02+)
  // Exact 1:1 silhouette across wireframe & solid with continuous staggered materialization:
  // inner core plates condense first, outer 3 shrouds follow right behind, wireframe hues morph smoothly
  // into solid structural edges, and depthWrite locks at >= 0.985 opacity for zero pop and zero X-ray haze.
  const sandboxHighlight = isSandbox ? scrollState.sandbox.highlightedLayer : 'all';
  const isSandboxCoreFocused = isSandbox && sandboxHighlight === 'core';
  const isSandboxPlateFocused =
    isSandbox && sandboxHighlight !== 'all' && sandboxHighlight !== 'core';
  const isInternalLayerFocused = isSandboxCoreFocused || isSandboxPlateFocused;

  const targetSolidFactor = Math.max(0, Math.min(1, 1 - sample.wireframeBlend));
  if (!palette.hasInitializedSolidFactor || snap) {
    palette.currentSolidFactor = targetSolidFactor;
    palette.hasInitializedSolidFactor = true;
  } else {
    const solidDamp = isSandbox ? 2.9 : 3.8;
    palette.currentSolidFactor = dampOrSnap(
      palette.currentSolidFactor,
      targetSolidFactor,
      solidDamp,
      dt,
      false
    );
  }

  const s = palette.currentSolidFactor;
  const cadDetail = sample.cadDetailBlend;

  // Staggered solid curves: internal layers harden first, then outer armor shrouds wrap over them
  const innerSolid = s <= 0.005 ? 0 : s >= 0.995 ? 1 : smoothstep01((s - 0.04) / 0.68);
  const shellSolid = s <= 0.005 ? 0 : s >= 0.995 ? 1 : smoothstep01((s - 0.22) / 0.74);
  const gimbalSolid = s <= 0.005 ? 0 : s >= 0.995 ? 1 : smoothstep01((s - 0.1) / 0.65);

  // Overlapping handoff curves keep visual density completely steady with zero mid-transition dip
  const shroudWireFade = 1 - smoothstep01((s - 0.45) / 0.52);
  const deckWireFade = 1 - smoothstep01((s - 0.35) / 0.55);
  const guideAxesFade = 1 - smoothstep01((s - 0.25) / 0.55);
  const detailCadFade = 1 - smoothstep01((s - 0.4) / 0.5);
  const shellBevelEdgeIn = smoothstep01((s - 0.45) / 0.5);
  const plateBevelEdgeIn = smoothstep01((s - 0.3) / 0.5);
  const detailBevelEdgeIn = smoothstep01((s - 0.4) / 0.5);

  const surfaceDamp = 10.5;
  const lineDamp = 9.0;

  // In Sandbox layer-focus mode, ghost Shell_Outer (and plates when CORE focused) via clean CAD wireframe
  // rather than translucent depthWrite:false armor meshes.
  const showShellSolid = shellSolid > 0.005 && !isInternalLayerFocused;
  const shellSolidTarget = showShellSolid ? shellSolid : 0.0;

  updateSolidSurfaceMaterial(
    nodes.shellArmorMat,
    shellSolidTarget,
    palette.slateBase,
    0.03 * shellSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );
  updateSolidSurfaceMaterial(
    nodes.shellTrimMat,
    shellSolidTarget,
    palette.slateElevated,
    0.08 * shellSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );

  // Primary 1:1 3-Shroud Outer Silhouette: cyan #38BDF8 morphs smoothly toward #94A3B8 during solid handoff
  const shroudColorT = isInternalLayerFocused ? 0 : smoothstep01((s - 0.35) / 0.5);
  palette.lineScratch.copy(palette.cyan).lerp(palette.slateBorder, shroudColorT);
  const shroudCadOpacity = Math.max(
    shroudWireFade * (0.78 + cadDetail * 0.06) * (isInternalLayerFocused ? 0.42 : 1.0),
    isInternalLayerFocused ? 0.34 : 0.0
  );
  updateLineMaterial(
    nodes.shellShroudCadWireMat,
    palette.lineScratch,
    shroudCadOpacity,
    lineDamp,
    dt,
    snap
  );

  // 3 Internal Deck Wireframes: cyan #38BDF8 -> #94A3B8 handoff to beveled solid plate edges
  const deckColorT = isSandboxCoreFocused ? 0 : smoothstep01((s - 0.25) / 0.5);
  palette.lineScratch.copy(palette.cyan).lerp(palette.slateBorder, deckColorT);
  const deckWireBase = deckWireFade * (0.53 + cadDetail * 0.11);
  const deckWireOpacity = Math.max(
    deckWireBase * (isInternalLayerFocused ? 0.45 : 1.0),
    isSandboxCoreFocused ? 0.28 : 0.0
  );
  updateLineMaterial(
    nodes.blueprintDeckWireMat,
    palette.lineScratch,
    deckWireOpacity,
    lineDamp,
    dt,
    snap
  );
  const showDeckWires = (nodes.blueprintDeckWireMat?.opacity ?? 0) > 0.006;
  for (let i = 0; i < nodes.blueprintDeckWires.length; i++) {
    const wireObj = nodes.blueprintDeckWires[i];
    if (wireObj) wireObj.visible = showDeckWires;
  }

  // 6 Clean Vertical Guide-Pin Axis Lines (#94A3B8 light slate, fade out as solid guide pins materialize)
  const guideAxesOpacity =
    guideAxesFade * (0.62 - cadDetail * 0.08) * (isInternalLayerFocused ? 0.4 : 1.0);
  updateLineMaterial(
    nodes.guidePinAxesWireMat,
    palette.slateBorder,
    guideAxesOpacity,
    lineDamp,
    dt,
    snap
  );
  if (nodes.guidePinAxesWire) {
    nodes.guidePinAxesWire.visible = (nodes.guidePinAxesWireMat?.opacity ?? 0) > 0.006;
  }

  // Solid-mode beveled armor outlines fade in smoothly on the exact same #94A3B8 tone as shroudWire fades out
  updateLineMaterial(
    nodes.shellArmorEdgeMat,
    palette.slateBorder,
    showShellSolid ? shellBevelEdgeIn * 0.52 : 0.0,
    lineDamp,
    dt,
    snap
  );

  // Detailed CAD Machine Lines (non-beveled optical crown, ribs, mount ring) -> #94A3B8
  const detailCadOpacity = Math.max(
    detailCadFade * cadDetail * 0.52 * (isInternalLayerFocused ? 0.4 : 1.0),
    isSandboxCoreFocused ? 0.22 : 0.0
  );
  updateLineMaterial(
    nodes.detailCadWireMat,
    palette.slateBorder,
    detailCadOpacity,
    lineDamp,
    dt,
    snap
  );

  // Non-beveled machine detail primitives (tabs, heatsink fins, pin collars, pins) — continuous lerp, no knee
  const machineDetailOpacity = isSandboxCoreFocused
    ? 0.22
    : THREE.MathUtils.lerp(cadDetail * 0.52, 0.4, s);
  updateLineMaterial(
    nodes.machineDetailEdgeMat,
    palette.slateBorder,
    machineDetailOpacity,
    lineDamp,
    dt,
    snap
  );

  // Shell spine stiffeners follow Shell_Outer visibility cleanly
  const shellSpineOpacity = isInternalLayerFocused
    ? 0.24
    : THREE.MathUtils.lerp(cadDetail * 0.5, 0.44, shellSolid);
  updateLineMaterial(
    nodes.shellSpineEdgeMat,
    palette.slateBorder,
    shellSpineOpacity,
    lineDamp,
    dt,
    snap
  );

  // Beveled machine detail edges (solid mode handoff)
  updateLineMaterial(
    nodes.detailEdgeMat,
    palette.slateBorder,
    !isSandboxCoreFocused ? detailBevelEdgeIn * 0.42 : 0.0,
    lineDamp,
    dt,
    snap
  );

  // 4. Skill category hover/focus & Sandbox layer highlights
  const activeHighlight = isSandbox
    ? sandboxHighlight
    : reducedMotion
      ? 'none'
      : scrollState.highlightedLayer;
  const frontendActive = activeHighlight === 'frontend';
  const logicActive = activeHighlight === 'logic';
  const infraActive = activeHighlight === 'infra';

  const plateSolidTarget = !isSandboxCoreFocused ? innerSolid : 0.0;
  const solidPlateEdgeOpacity = plateBevelEdgeIn * 0.44;

  updateLayerMaterials(
    nodes.frontendSolidMat,
    nodes.frontendEdgeMat,
    frontendActive,
    isSandboxPlateFocused && !frontendActive,
    palette.cyan,
    palette,
    plateSolidTarget,
    solidPlateEdgeOpacity,
    0.02 * innerSolid,
    isSandbox ? 0.52 : 0.4,
    surfaceDamp,
    dt,
    snap
  );
  updateSolidSurfaceMaterial(
    nodes.frontendAccentMat,
    plateSolidTarget,
    palette.slateElevated,
    frontendActive ? 0.85 : isSandboxPlateFocused ? 0.04 : 0.22 * innerSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );

  updateLayerMaterials(
    nodes.logicSolidMat,
    nodes.logicEdgeMat,
    logicActive,
    isSandboxPlateFocused && !logicActive,
    palette.amber,
    palette,
    plateSolidTarget,
    solidPlateEdgeOpacity,
    0.025 * innerSolid,
    isSandbox ? 0.56 : 0.45,
    surfaceDamp,
    dt,
    snap
  );
  // Peak core resonance (Chapter 05 Contact / Direct Inquiry when monolith is sealed at high coreEmissive)
  const liveSignalBoost = isSandbox ? 0 : smoothstep01((sample.coreEmissive - 1.45) / 0.75);

  updateSolidSurfaceMaterial(
    nodes.logicBusMat,
    plateSolidTarget,
    palette.slateElevated,
    logicActive
      ? 0.95
      : isSandboxPlateFocused
        ? 0.05
        : (0.26 + liveSignalBoost * 0.44) * innerSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );

  // Layer_Logic bus bar circuit edges: amber #F59E0B focal point in Ch 01, smooth lerp in solid, bright in Ch 05 live signal
  const logicBusEdgeTarget = logicActive
    ? 1.0
    : isSandboxCoreFocused
      ? 0.42
      : isSandboxPlateFocused
        ? 0.16
        : THREE.MathUtils.lerp(cadDetail * 0.9, 0.42 + liveSignalBoost * 0.46, s);
  updateLineMaterial(
    nodes.logicBusEdgeMat,
    palette.amber,
    logicBusEdgeTarget,
    lineDamp,
    dt,
    snap
  );

  updateLayerMaterials(
    nodes.infraSolidMat,
    nodes.infraEdgeMat,
    infraActive,
    isSandboxPlateFocused && !infraActive,
    palette.cyan,
    palette,
    plateSolidTarget,
    solidPlateEdgeOpacity,
    0.02 * innerSolid,
    isSandbox ? 0.52 : 0.4,
    surfaceDamp,
    dt,
    snap
  );
  updateSolidSurfaceMaterial(
    nodes.infraAccentMat,
    plateSolidTarget,
    palette.slateElevated,
    infraActive ? 0.55 : isSandboxPlateFocused ? 0.0 : 0.04 * innerSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );

  updateSolidSurfaceMaterial(
    nodes.guidePinMat,
    plateSolidTarget,
    palette.slateElevated,
    0.06 * innerSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );

  // 5. Core_Signal emissive ramp, orbital gimbal, & Chapter 04 activeProjectAccent color blend
  palette.projectScratch.set(scrollState.activeProjectAccent);
  palette.blendedCore
    .copy(palette.amber)
    .lerp(palette.projectScratch, sample.projectAccentWeight);

  const effectiveCoreEmissive = isSandboxCoreFocused
    ? 2.35
    : isSandboxPlateFocused
      ? sample.coreEmissive * 0.65
      : sample.coreEmissive;

  if (nodes.coreSignal) {
    if (reducedMotion) {
      nodes.coreSignal.rotation.set(0, 0.35, 0);
    } else {
      nodes.coreSignal.rotation.y += dt * (isSandboxCoreFocused ? 0.85 : 0.45);
      nodes.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.08;
    }
  }
  if (nodes.coreGimbal) {
    if (reducedMotion) {
      nodes.coreGimbal.rotation.set(0.32, 0.2, 0.14);
    } else {
      nodes.coreGimbal.rotation.y -= dt * (isSandboxCoreFocused ? 1.1 : 0.65);
      nodes.coreGimbal.rotation.x = 0.3 + Math.sin(elapsed * 0.75) * 0.1;
    }
  }
  if (nodes.coreSolidMat) {
    // Always solid depthWrite = true so the amber crystal never suffers X-ray face-sorting bleed inside wireframes
    lerpOrSnapColor(nodes.coreSolidMat.color, palette.blendedCore, 6, dt, snap);
    lerpOrSnapColor(nodes.coreSolidMat.emissive, palette.blendedCore, 6, dt, snap);
    nodes.coreSolidMat.opacity = 1.0;
    nodes.coreSolidMat.transparent = false;
    nodes.coreSolidMat.depthWrite = true;
    nodes.coreSolidMat.emissiveIntensity = dampOrSnap(
      nodes.coreSolidMat.emissiveIntensity,
      effectiveCoreEmissive,
      dampFactor,
      dt,
      snap
    );
  }
  updateSolidSurfaceMaterial(
    nodes.coreGimbalMat,
    gimbalSolid,
    palette.slateElevated,
    isSandboxCoreFocused ? 0.45 : 0.12 * gimbalSolid,
    palette,
    surfaceDamp,
    dt,
    snap
  );
  if (nodes.coreGimbalMat) {
    lerpOrSnapColor(nodes.coreGimbalMat.emissive, palette.blendedCore, 6, dt, snap);
  }

  // Crystal wireframe stays Amber (#F59E0B -> projectAccent in Ch 04) across all phases
  const crystalWireOpacity = isSandboxCoreFocused ? 1.0 : THREE.MathUtils.lerp(0.96, 0.74, s);
  updateLineMaterial(
    nodes.coreCrystalWireMat,
    palette.blendedCore,
    crystalWireOpacity,
    lineDamp,
    dt,
    snap
  );

  // Gimbal wireframe smoothly shifts Cyan (#38BDF8) -> Slate (#94A3B8) as solid forms
  palette.lineScratch.copy(palette.cyan).lerp(palette.slateBorder, smoothstep01((s - 0.25) / 0.5));
  updateLineMaterial(
    nodes.coreGimbalWireMat,
    isSandboxCoreFocused ? palette.amber : palette.lineScratch,
    isSandboxCoreFocused ? 0.92 : THREE.MathUtils.lerp(0.72, 0.48, s),
    lineDamp,
    dt,
    snap
  );

  if (nodes.coreLight) {
    lerpOrSnapColor(nodes.coreLight.color, palette.blendedCore, 6, dt, snap);
    nodes.coreLight.intensity = dampOrSnap(
      nodes.coreLight.intensity,
      effectiveCoreEmissive * (liveSignalBoost > 0.2 ? 1.65 : 1.15),
      dampFactor,
      dt,
      snap
    );
  }
}
