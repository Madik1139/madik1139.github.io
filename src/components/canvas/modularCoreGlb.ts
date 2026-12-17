import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import type { ModularCorePalette } from './modularCoreFrame';
import type { InterpolatedSceneState } from './sceneKeyframes';

export interface GlbMaterialHandle {
  readonly material: THREE.MeshStandardMaterial;
  readonly baseColor: THREE.Color;
}

export interface PreparedGlbCore {
  readonly scene: THREE.Object3D;
  readonly shellOuter: THREE.Object3D;
  readonly layerFrontend: THREE.Object3D;
  readonly layerLogic: THREE.Object3D;
  readonly layerInfra: THREE.Object3D;
  readonly coreSignal: THREE.Object3D;
  readonly restFrontendY: number;
  readonly restLogicY: number;
  readonly restInfraY: number;
  readonly restShellScale: THREE.Vector3;
  readonly shellMaterials: readonly GlbMaterialHandle[];
  readonly frontendMaterials: readonly GlbMaterialHandle[];
  readonly logicMaterials: readonly GlbMaterialHandle[];
  readonly infraMaterials: readonly GlbMaterialHandle[];
  readonly coreMaterials: readonly GlbMaterialHandle[];
  readonly shellEdgeMat: THREE.LineBasicMaterial;
  readonly frontendEdgeMat: THREE.LineBasicMaterial;
  readonly logicEdgeMat: THREE.LineBasicMaterial;
  readonly infraEdgeMat: THREE.LineBasicMaterial;
  readonly coreEdgeMat: THREE.LineBasicMaterial;
  readonly disposableGeometries: readonly THREE.BufferGeometry[];
  readonly disposableMaterials: readonly THREE.Material[];
}

function attachCleanEdgesOverlay(
  node: THREE.Object3D,
  edgeMaterial: THREE.LineBasicMaterial,
  disposableGeometries: THREE.BufferGeometry[]
): void {
  const meshes: THREE.Mesh[] = [];
  node.traverse((child) => {
    if (child instanceof THREE.Mesh && child.geometry) {
      meshes.push(child);
    }
  });

  for (const mesh of meshes) {
    const edgesGeometry = new THREE.EdgesGeometry(mesh.geometry, 25);
    disposableGeometries.push(edgesGeometry);
    const edgeLines = new THREE.LineSegments(edgesGeometry, edgeMaterial);
    edgeLines.name = `${mesh.name || 'Mesh'}_BlueprintEdges`;
    mesh.add(edgeLines);
  }
}

function collectStandardMaterials(
  node: THREE.Object3D,
  out: GlbMaterialHandle[],
  seen: Set<THREE.MeshStandardMaterial>
): void {
  node.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const mat of materials) {
      if (mat instanceof THREE.MeshStandardMaterial && !seen.has(mat)) {
        seen.add(mat);
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = 1;
        mat.polygonOffsetUnits = 1;
        out.push({
          material: mat,
          baseColor: mat.color.clone(),
        });
      }
    }
  });
}

/**
 * Clones a loaded GLTF scene, validates the 5-node naming contract, clones
 * all mesh materials to avoid mutating the shared GLTF cache, and collects
 * disposable material handles for clean teardown on unmount.
 */
export function prepareGlbCoreScene(sourceScene: THREE.Object3D): PreparedGlbCore | null {
  const clonedScene = sourceScene.clone(true);

  const shellOuter = clonedScene.getObjectByName('Shell_Outer');
  const layerFrontend = clonedScene.getObjectByName('Layer_Frontend');
  const layerLogic = clonedScene.getObjectByName('Layer_Logic');
  const layerInfra = clonedScene.getObjectByName('Layer_Infra');
  const coreSignal = clonedScene.getObjectByName('Core_Signal');

  if (!shellOuter || !layerFrontend || !layerLogic || !layerInfra || !coreSignal) {
    return null;
  }

  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];

  clonedScene.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    if (Array.isArray(child.material)) {
      const clonedList = child.material.map((mat) => {
        const copy = mat.clone();
        disposableMaterials.push(copy);
        return copy;
      });
      child.material = clonedList;
    } else if (child.material) {
      const copy = child.material.clone();
      disposableMaterials.push(copy);
      child.material = copy;
    }
  });

  const shellMaterials: GlbMaterialHandle[] = [];
  const frontendMaterials: GlbMaterialHandle[] = [];
  const logicMaterials: GlbMaterialHandle[] = [];
  const infraMaterials: GlbMaterialHandle[] = [];
  const coreMaterials: GlbMaterialHandle[] = [];
  const seenMaterials = new Set<THREE.MeshStandardMaterial>();

  collectStandardMaterials(shellOuter, shellMaterials, seenMaterials);
  collectStandardMaterials(layerFrontend, frontendMaterials, seenMaterials);
  collectStandardMaterials(layerLogic, logicMaterials, seenMaterials);
  collectStandardMaterials(layerInfra, infraMaterials, seenMaterials);
  collectStandardMaterials(coreSignal, coreMaterials, seenMaterials);

  coreSignal.renderOrder = 1;
  layerLogic.renderOrder = 2;
  layerFrontend.renderOrder = 3;
  layerInfra.renderOrder = 3;
  shellOuter.renderOrder = 4;

  const shellEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.78 });
  const frontendEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.54 });
  const logicEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.54 });
  const infraEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.54 });
  const coreEdgeMat = new THREE.LineBasicMaterial({ color: '#F59E0B', transparent: true, opacity: 0.9 });

  disposableMaterials.push(shellEdgeMat, frontendEdgeMat, logicEdgeMat, infraEdgeMat, coreEdgeMat);

  attachCleanEdgesOverlay(shellOuter, shellEdgeMat, disposableGeometries);
  attachCleanEdgesOverlay(layerFrontend, frontendEdgeMat, disposableGeometries);
  attachCleanEdgesOverlay(layerLogic, logicEdgeMat, disposableGeometries);
  attachCleanEdgesOverlay(layerInfra, infraEdgeMat, disposableGeometries);
  attachCleanEdgesOverlay(coreSignal, coreEdgeMat, disposableGeometries);

  return {
    scene: clonedScene,
    shellOuter,
    layerFrontend,
    layerLogic,
    layerInfra,
    coreSignal,
    restFrontendY: layerFrontend.position.y,
    restLogicY: layerLogic.position.y,
    restInfraY: layerInfra.position.y,
    restShellScale: shellOuter.scale.clone(),
    shellMaterials,
    frontendMaterials,
    logicMaterials,
    infraMaterials,
    coreMaterials,
    shellEdgeMat,
    frontendEdgeMat,
    logicEdgeMat,
    infraEdgeMat,
    coreEdgeMat,
    disposableGeometries,
    disposableMaterials,
  };
}

export function disposeGlbCoreScene(prepared: PreparedGlbCore): void {
  for (const geometry of prepared.disposableGeometries) {
    geometry.dispose();
  }
  for (const material of prepared.disposableMaterials) {
    material.dispose();
  }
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

function smoothstep01(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function animateGlbLayerMaterials(
  materials: readonly GlbMaterialHandle[],
  edgeMat: THREE.LineBasicMaterial,
  active: boolean,
  dimmed: boolean,
  accentColor: THREE.Color,
  idleEdgeColor: THREE.Color,
  palette: ModularCorePalette,
  solidOpacityTarget: number,
  wireOpacityTarget: number,
  idleEmissive: number,
  activeEmissive: number,
  surfaceDamp: number,
  dt: number,
  snap: boolean
): void {
  for (const { material: mat, baseColor } of materials) {
    const nextOpacity = dampOrSnap(mat.opacity, solidOpacityTarget, surfaceDamp, dt, snap);
    const isOpaque = nextOpacity >= 0.985;
    mat.opacity = isOpaque ? 1.0 : nextOpacity;
    mat.visible = mat.opacity > 0.005;
    mat.transparent = !isOpaque;
    mat.depthWrite = isOpaque;
    const shadeT = smoothstep01(mat.opacity);
    palette.surfaceScratch
      .copy(palette.canvasDark)
      .lerp(dimmed ? palette.slateDimmed : baseColor, 0.25 + shadeT * 0.75);
    lerpOrSnapColor(mat.color, palette.surfaceScratch, 10, dt, snap);
    mat.envMapIntensity = shadeT * shadeT;
    lerpOrSnapColor(mat.emissive, accentColor, 8, dt, snap);
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      active ? activeEmissive : dimmed ? 0 : idleEmissive,
      8,
      dt,
      snap
    );
  }
  lerpOrSnapColor(edgeMat.color, active ? accentColor : idleEdgeColor, 8, dt, snap);
  edgeMat.opacity = dampOrSnap(
    edgeMat.opacity,
    active ? 1.0 : dimmed ? Math.min(0.22, wireOpacityTarget) : wireOpacityTarget,
    9,
    dt,
    snap
  );
  edgeMat.visible = edgeMat.opacity > 0.006;
}

/**
 * Per-frame driver for the final Blender `.glb` ModularCore, matching the
 * exact 5-node choreography of the procedural placeholder.
 */
export function animateGlbCoreFrame(
  root: THREE.Group,
  prepared: PreparedGlbCore,
  coreLight: THREE.PointLight | null,
  palette: ModularCorePalette,
  sample: InterpolatedSceneState,
  elapsed: number,
  dt: number,
  isMobile: boolean,
  reducedMotion: boolean
): void {
  const dampFactor = 5.5;
  const snap = reducedMotion;
  const isSandbox = scrollState.sandbox.active;
  const pointerScale = isMobile || reducedMotion || isSandbox ? 0 : 1;

  // 1. Root transform + subtle cursor tilt (paused during manual Sandbox inspection)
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

  // 2. Exploded view vertical plate separation relative to GLB rest pose
  const explode = sample.explodeFactor;
  prepared.layerFrontend.position.y = dampOrSnap(
    prepared.layerFrontend.position.y,
    prepared.restFrontendY + explode * 0.62,
    dampFactor,
    dt,
    snap
  );
  prepared.layerLogic.position.y = dampOrSnap(
    prepared.layerLogic.position.y,
    prepared.restLogicY,
    dampFactor,
    dt,
    snap
  );
  prepared.layerInfra.position.y = dampOrSnap(
    prepared.layerInfra.position.y,
    prepared.restInfraY - explode * 0.62,
    dampFactor,
    dt,
    snap
  );

  const shellXZMult = 1.0 + explode * 0.14;
  const shellYMult = 1.0 + explode * 0.14;
  prepared.shellOuter.scale.set(
    dampOrSnap(
      prepared.shellOuter.scale.x,
      prepared.restShellScale.x * shellXZMult,
      dampFactor,
      dt,
      snap
    ),
    dampOrSnap(
      prepared.shellOuter.scale.y,
      prepared.restShellScale.y * shellYMult,
      dampFactor,
      dt,
      snap
    ),
    dampOrSnap(
      prepared.shellOuter.scale.z,
      prepared.restShellScale.z * shellXZMult,
      dampFactor,
      dt,
      snap
    )
  );

  // 3. Progressive Multi-Tone CAD Wireframe -> Matte Dark Solid (staggered, zero depthWrite pop)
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
  const innerSolid = s <= 0.005 ? 0 : s >= 0.995 ? 1 : smoothstep01((s - 0.04) / 0.68);
  const shellSolid = s <= 0.005 ? 0 : s >= 0.995 ? 1 : smoothstep01((s - 0.22) / 0.74);
  const surfaceDamp = 10.5;
  const showShellSolid = shellSolid > 0.005 && !isInternalLayerFocused;
  const shellSolidTarget = showShellSolid ? shellSolid : 0.0;

  for (const { material: mat, baseColor } of prepared.shellMaterials) {
    const nextOpacity = dampOrSnap(mat.opacity, shellSolidTarget, surfaceDamp, dt, snap);
    const isOpaque = nextOpacity >= 0.985;
    mat.opacity = isOpaque ? 1.0 : nextOpacity;
    mat.visible = mat.opacity > 0.005;
    mat.transparent = !isOpaque;
    mat.depthWrite = isOpaque;
    const shadeT = smoothstep01(mat.opacity);
    palette.surfaceScratch.copy(palette.canvasDark).lerp(baseColor, 0.25 + shadeT * 0.75);
    lerpOrSnapColor(mat.color, palette.surfaceScratch, 10, dt, snap);
    mat.envMapIntensity = shadeT * shadeT;
    mat.emissiveIntensity = dampOrSnap(mat.emissiveIntensity, 0.06 * shellSolid, dampFactor, dt, snap);
  }
  const shellHueT = isInternalLayerFocused ? 0 : smoothstep01((s - 0.35) / 0.5);
  palette.lineScratch.copy(palette.cyan).lerp(palette.slateBorder, shellHueT);
  lerpOrSnapColor(prepared.shellEdgeMat.color, palette.lineScratch, 8, dt, snap);
  const shellEdgeOpacity = isInternalLayerFocused
    ? 0.34
    : THREE.MathUtils.lerp(0.76 + cadDetail * 0.06, 0.46, s);
  prepared.shellEdgeMat.opacity = dampOrSnap(
    prepared.shellEdgeMat.opacity,
    shellEdgeOpacity,
    9,
    dt,
    snap
  );
  prepared.shellEdgeMat.visible = prepared.shellEdgeMat.opacity > 0.006;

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
  const frontendWireTarget = isSandboxCoreFocused
    ? 0.28
    : THREE.MathUtils.lerp(0.54 + cadDetail * 0.16, 0.42, s);
  const logicWireTarget = isSandboxCoreFocused
    ? 0.42
    : THREE.MathUtils.lerp(0.54 + cadDetail * 0.34, 0.44, s);
  const infraWireTarget = isSandboxCoreFocused
    ? 0.24
    : THREE.MathUtils.lerp(0.52 + cadDetail * 0.04, 0.4, s);

  const deckHueT = smoothstep01((s - 0.25) / 0.5);
  palette.lineScratch.copy(palette.cyan).lerp(palette.slateBorder, deckHueT);
  animateGlbLayerMaterials(
    prepared.frontendMaterials,
    prepared.frontendEdgeMat,
    frontendActive,
    isSandboxPlateFocused && !frontendActive,
    palette.cyan,
    palette.lineScratch,
    palette,
    plateSolidTarget,
    frontendWireTarget,
    0.025 * innerSolid,
    isSandbox ? 0.56 : 0.42,
    surfaceDamp,
    dt,
    snap
  );
  palette.lineScratch
    .copy(cadDetail > 0.45 ? palette.amber : palette.cyan)
    .lerp(palette.slateBorder, deckHueT);
  animateGlbLayerMaterials(
    prepared.logicMaterials,
    prepared.logicEdgeMat,
    logicActive,
    isSandboxPlateFocused && !logicActive,
    palette.amber,
    palette.lineScratch,
    palette,
    plateSolidTarget,
    logicWireTarget,
    0.03 * innerSolid,
    isSandbox ? 0.6 : 0.48,
    surfaceDamp,
    dt,
    snap
  );
  palette.lineScratch
    .copy(cadDetail < 0.45 ? palette.cyan : palette.slateBorder)
    .lerp(palette.slateBorder, deckHueT);
  animateGlbLayerMaterials(
    prepared.infraMaterials,
    prepared.infraEdgeMat,
    infraActive,
    isSandboxPlateFocused && !infraActive,
    palette.cyan,
    palette.lineScratch,
    palette,
    plateSolidTarget,
    infraWireTarget,
    0.025 * innerSolid,
    isSandbox ? 0.56 : 0.42,
    surfaceDamp,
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

  if (reducedMotion) {
    prepared.coreSignal.rotation.set(0, 0.35, 0);
  } else {
    prepared.coreSignal.rotation.y += dt * (isSandboxCoreFocused ? 0.85 : 0.45);
    prepared.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.12;
  }

  for (const { material: mat } of prepared.coreMaterials) {
    lerpOrSnapColor(mat.color, palette.blendedCore, 6, dt, snap);
    lerpOrSnapColor(mat.emissive, palette.blendedCore, 6, dt, snap);
    mat.opacity = 1.0;
    mat.transparent = false;
    mat.depthWrite = true;
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      effectiveCoreEmissive,
      dampFactor,
      dt,
      snap
    );
  }
  lerpOrSnapColor(prepared.coreEdgeMat.color, palette.blendedCore, 6, dt, snap);
  prepared.coreEdgeMat.opacity = dampOrSnap(
    prepared.coreEdgeMat.opacity,
    isSandboxCoreFocused ? 1.0 : THREE.MathUtils.lerp(0.94, 0.72, s),
    9,
    dt,
    snap
  );

  if (coreLight) {
    const liveSignalBoost = isSandbox ? 0 : smoothstep01((sample.coreEmissive - 1.45) / 0.75);
    lerpOrSnapColor(coreLight.color, palette.blendedCore, 6, dt, snap);
    coreLight.intensity = dampOrSnap(
      coreLight.intensity,
      effectiveCoreEmissive * (liveSignalBoost > 0.2 ? 2.4 : 2.1),
      dampFactor,
      dt,
      snap
    );
  }
}
