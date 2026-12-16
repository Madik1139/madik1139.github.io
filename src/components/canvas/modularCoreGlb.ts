import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import type { ModularCorePalette } from './modularCoreFrame';
import type { InterpolatedSceneState } from './sceneKeyframes';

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
  readonly shellMaterials: readonly THREE.MeshStandardMaterial[];
  readonly frontendMaterials: readonly THREE.MeshStandardMaterial[];
  readonly logicMaterials: readonly THREE.MeshStandardMaterial[];
  readonly infraMaterials: readonly THREE.MeshStandardMaterial[];
  readonly coreMaterials: readonly THREE.MeshStandardMaterial[];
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
  out: THREE.MeshStandardMaterial[]
): void {
  node.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const mat of materials) {
      if (mat instanceof THREE.MeshStandardMaterial && !out.includes(mat)) {
        mat.transparent = true;
        mat.polygonOffset = true;
        mat.polygonOffsetFactor = 1;
        mat.polygonOffsetUnits = 1;
        out.push(mat);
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

  const shellMaterials: THREE.MeshStandardMaterial[] = [];
  const frontendMaterials: THREE.MeshStandardMaterial[] = [];
  const logicMaterials: THREE.MeshStandardMaterial[] = [];
  const infraMaterials: THREE.MeshStandardMaterial[] = [];
  const coreMaterials: THREE.MeshStandardMaterial[] = [];

  collectStandardMaterials(shellOuter, shellMaterials);
  collectStandardMaterials(layerFrontend, frontendMaterials);
  collectStandardMaterials(layerLogic, logicMaterials);
  collectStandardMaterials(layerInfra, infraMaterials);
  collectStandardMaterials(coreSignal, coreMaterials);

  const shellEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.85 });
  const frontendEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.78 });
  const logicEdgeMat = new THREE.LineBasicMaterial({ color: '#F59E0B', transparent: true, opacity: 0.72 });
  const infraEdgeMat = new THREE.LineBasicMaterial({ color: '#94A3B8', transparent: true, opacity: 0.7 });
  const coreEdgeMat = new THREE.LineBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.75 });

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

function animateGlbLayerMaterials(
  materials: readonly THREE.MeshStandardMaterial[],
  edgeMat: THREE.LineBasicMaterial,
  active: boolean,
  accentColor: THREE.Color,
  idleEdgeColor: THREE.Color,
  solidOpacityTarget: number,
  wireOpacityTarget: number,
  idleEmissive: number,
  activeEmissive: number,
  dampFactor: number,
  dt: number,
  snap: boolean
): void {
  for (const mat of materials) {
    mat.opacity = dampOrSnap(mat.opacity, Math.max(0.06, solidOpacityTarget), dampFactor, dt, snap);
    mat.depthWrite = mat.opacity > 0.72;
    lerpOrSnapColor(mat.emissive, accentColor, 8, dt, snap);
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      active ? activeEmissive : idleEmissive,
      8,
      dt,
      snap
    );
  }
  lerpOrSnapColor(edgeMat.color, active ? accentColor : idleEdgeColor, 8, dt, snap);
  edgeMat.opacity = dampOrSnap(
    edgeMat.opacity,
    active ? 1.0 : Math.max(0.42, wireOpacityTarget),
    8,
    dt,
    snap
  );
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

  // 2. Exploded view plate separation relative to GLB rest pose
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

  const shellScaleMult = 1.0 + explode * 0.14;
  prepared.shellOuter.scale.set(
    dampOrSnap(
      prepared.shellOuter.scale.x,
      prepared.restShellScale.x * shellScaleMult,
      dampFactor,
      dt,
      snap
    ),
    dampOrSnap(
      prepared.shellOuter.scale.y,
      prepared.restShellScale.y * shellScaleMult,
      dampFactor,
      dt,
      snap
    ),
    dampOrSnap(
      prepared.shellOuter.scale.z,
      prepared.restShellScale.z * shellScaleMult,
      dampFactor,
      dt,
      snap
    )
  );

  // 3. Smooth EdgesGeometry wireframe -> matte solid blend on Shell_Outer & plates
  const sandboxHighlight = isSandbox ? scrollState.sandbox.highlightedLayer : 'all';
  const isSandboxCoreFocused = isSandbox && sandboxHighlight === 'core';
  const isSandboxPlateFocused =
    isSandbox && sandboxHighlight !== 'all' && sandboxHighlight !== 'core';

  const solidFactor = 1 - sample.wireframeBlend;
  const solidVisibility = (0.06 + solidFactor * 0.88) * sample.sceneDim;
  const wireVisibility = (0.42 + sample.wireframeBlend * 0.48) * Math.max(0.55, sample.sceneDim);
  const shellFocusScale = isSandboxCoreFocused ? 0.42 : 1.0;

  for (const mat of prepared.shellMaterials) {
    mat.opacity = dampOrSnap(
      mat.opacity,
      (0.04 + solidFactor * 0.48) * sample.sceneDim * shellFocusScale,
      dampFactor,
      dt,
      snap
    );
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      0.06 * solidFactor,
      dampFactor,
      dt,
      snap
    );
  }
  prepared.shellEdgeMat.opacity = dampOrSnap(
    prepared.shellEdgeMat.opacity,
    wireVisibility * (isSandboxCoreFocused ? 0.45 : 1.0),
    dampFactor,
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

  animateGlbLayerMaterials(
    prepared.frontendMaterials,
    prepared.frontendEdgeMat,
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
  animateGlbLayerMaterials(
    prepared.logicMaterials,
    prepared.logicEdgeMat,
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
  animateGlbLayerMaterials(
    prepared.infraMaterials,
    prepared.infraEdgeMat,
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

  if (reducedMotion) {
    prepared.coreSignal.rotation.set(0, 0.35, 0);
  } else {
    prepared.coreSignal.rotation.y += dt * (isSandboxCoreFocused ? 0.85 : 0.45);
    prepared.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.12;
  }

  for (const mat of prepared.coreMaterials) {
    lerpOrSnapColor(mat.color, palette.blendedCore, 6, dt, snap);
    lerpOrSnapColor(mat.emissive, palette.blendedCore, 6, dt, snap);
    mat.opacity = dampOrSnap(
      mat.opacity,
      isSandboxCoreFocused ? 1.0 : (0.24 + solidFactor * 0.76) * Math.max(0.55, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      effectiveCoreEmissive * Math.max(0.6, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
  }
  lerpOrSnapColor(
    prepared.coreEdgeMat.color,
    isSandboxCoreFocused
      ? palette.amber
      : sample.projectAccentWeight > 0.2
        ? palette.blendedCore
        : palette.cyan,
    6,
    dt,
    snap
  );
  prepared.coreEdgeMat.opacity = dampOrSnap(
    prepared.coreEdgeMat.opacity,
    isSandboxCoreFocused
      ? 1.0
      : (0.5 + sample.wireframeBlend * 0.35) * Math.max(0.5, sample.sceneDim),
    dampFactor,
    dt,
    snap
  );

  if (coreLight) {
    lerpOrSnapColor(coreLight.color, palette.blendedCore, 6, dt, snap);
    coreLight.intensity = dampOrSnap(
      coreLight.intensity,
      effectiveCoreEmissive * 2.1 * sample.sceneDim,
      dampFactor,
      dt,
      snap
    );
  }
}
