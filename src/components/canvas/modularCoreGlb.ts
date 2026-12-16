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
  readonly disposableMaterials: readonly THREE.Material[];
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
    disposableMaterials,
  };
}

export function disposeGlbCoreScene(prepared: PreparedGlbCore): void {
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
  active: boolean,
  accentColor: THREE.Color,
  wireframeMode: boolean,
  opacityTarget: number,
  idleEmissive: number,
  activeEmissive: number,
  dampFactor: number,
  dt: number,
  snap: boolean
): void {
  for (const mat of materials) {
    mat.wireframe = wireframeMode;
    mat.opacity = dampOrSnap(mat.opacity, Math.max(0.18, opacityTarget), dampFactor, dt, snap);
    lerpOrSnapColor(mat.emissive, accentColor, 8, dt, snap);
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      active ? activeEmissive : idleEmissive,
      8,
      dt,
      snap
    );
  }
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
  const pointerScale = isMobile || reducedMotion ? 0 : 1;

  // 1. Root transform + subtle cursor tilt
  root.position.x = dampOrSnap(root.position.x, sample.objectOffsetX, dampFactor, dt, snap);
  const idleFloatY = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.04;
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
    (reducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.04);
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

  // 3. Wireframe -> matte solid blend on Shell_Outer & plates
  const wireframeActive = sample.wireframeBlend > 0.55;
  const solidVisibility = (1 - sample.wireframeBlend * 0.55) * sample.sceneDim;

  for (const mat of prepared.shellMaterials) {
    mat.wireframe = wireframeActive;
    mat.opacity = dampOrSnap(
      mat.opacity,
      Math.max(0.22, wireframeActive ? sample.sceneDim * 0.85 : solidVisibility),
      dampFactor,
      dt,
      snap
    );
    if (wireframeActive) {
      lerpOrSnapColor(mat.emissive, palette.cyan, 8, dt, snap);
      mat.emissiveIntensity = dampOrSnap(mat.emissiveIntensity, 0.35, dampFactor, dt, snap);
    } else {
      mat.emissiveIntensity = dampOrSnap(mat.emissiveIntensity, 0.04, dampFactor, dt, snap);
    }
  }

  // 4. Skill category hover/focus highlights
  const highlight = reducedMotion ? 'none' : scrollState.highlightedLayer;
  animateGlbLayerMaterials(
    prepared.frontendMaterials,
    highlight === 'frontend',
    palette.cyan,
    wireframeActive,
    solidVisibility,
    0.08,
    0.95,
    dampFactor,
    dt,
    snap
  );
  animateGlbLayerMaterials(
    prepared.logicMaterials,
    highlight === 'logic',
    palette.amber,
    wireframeActive,
    solidVisibility,
    0.14,
    1.05,
    dampFactor,
    dt,
    snap
  );
  animateGlbLayerMaterials(
    prepared.infraMaterials,
    highlight === 'infra',
    palette.cyan,
    wireframeActive,
    solidVisibility,
    0.06,
    0.95,
    dampFactor,
    dt,
    snap
  );

  // 5. Core_Signal emissive ramp & Chapter 04 activeProjectAccent color blend
  palette.projectScratch.set(scrollState.activeProjectAccent);
  palette.blendedCore
    .copy(palette.amber)
    .lerp(palette.projectScratch, sample.projectAccentWeight);

  if (reducedMotion) {
    prepared.coreSignal.rotation.set(0, 0.35, 0);
  } else {
    prepared.coreSignal.rotation.y += dt * 0.45;
    prepared.coreSignal.rotation.z = Math.sin(elapsed * 0.65) * 0.12;
  }

  for (const mat of prepared.coreMaterials) {
    lerpOrSnapColor(mat.color, palette.blendedCore, 6, dt, snap);
    lerpOrSnapColor(mat.emissive, palette.blendedCore, 6, dt, snap);
    mat.emissiveIntensity = dampOrSnap(
      mat.emissiveIntensity,
      sample.coreEmissive * Math.max(0.65, sample.sceneDim),
      dampFactor,
      dt,
      snap
    );
  }

  if (coreLight) {
    lerpOrSnapColor(coreLight.color, palette.blendedCore, 6, dt, snap);
    coreLight.intensity = dampOrSnap(
      coreLight.intensity,
      sample.coreEmissive * 2.1 * sample.sceneDim,
      dampFactor,
      dt,
      snap
    );
  }
}
