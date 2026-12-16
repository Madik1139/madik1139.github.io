import * as THREE from 'three';

export interface CoreGeometries {
  readonly shellEdges: THREE.EdgesGeometry;
  readonly shellPanelX: THREE.BoxGeometry;
  readonly shellPanelXEdges: THREE.EdgesGeometry;
  readonly shellCornerRail: THREE.BoxGeometry;
  readonly frontendPlate: THREE.BoxGeometry;
  readonly frontendPlateEdges: THREE.EdgesGeometry;
  readonly frontendBar: THREE.BoxGeometry;
  readonly frontendBarEdges: THREE.EdgesGeometry;
  readonly logicFrameZ: THREE.BoxGeometry;
  readonly logicFrameX: THREE.BoxGeometry;
  readonly logicOuterEdges: THREE.EdgesGeometry;
  readonly logicInnerEdges: THREE.EdgesGeometry;
  readonly infraBlock: THREE.BoxGeometry;
  readonly infraBlockEdges: THREE.EdgesGeometry;
  readonly infraFoot: THREE.BoxGeometry;
  readonly coreOcta: THREE.OctahedronGeometry;
  readonly coreWireEdges: THREE.EdgesGeometry;
}

export const SHELL_CORNER_POSITIONS: readonly (readonly [number, number, number])[] = [
  [-1.02, 0, -1.02],
  [1.02, 0, -1.02],
  [-1.02, 0, 1.02],
  [1.02, 0, 1.02],
];

export function createCoreGeometries(): CoreGeometries {
  const shellFrame = new THREE.BoxGeometry(2.16, 1.86, 2.16);
  const shellEdges = new THREE.EdgesGeometry(shellFrame);
  shellFrame.dispose();

  const shellPanelX = new THREE.BoxGeometry(0.06, 1.48, 1.72);
  const shellPanelXEdges = new THREE.EdgesGeometry(shellPanelX);
  const shellCornerRail = new THREE.BoxGeometry(0.08, 1.8, 0.08);

  const frontendPlate = new THREE.BoxGeometry(1.74, 0.2, 1.74);
  const frontendPlateEdges = new THREE.EdgesGeometry(frontendPlate);
  const frontendBar = new THREE.BoxGeometry(1.16, 0.05, 0.16);
  const frontendBarEdges = new THREE.EdgesGeometry(frontendBar);

  // Hollow precision chassis around a 0.94 x 0.94 central aperture so Core_Signal
  // floats cleanly at (0, 0, 0) with zero mesh interpenetration or coplanar Z-fighting.
  const logicFrameZ = new THREE.BoxGeometry(1.62, 0.22, 0.34);
  const logicFrameX = new THREE.BoxGeometry(0.34, 0.22, 0.936);
  const logicOuterBox = new THREE.BoxGeometry(1.62, 0.22, 1.62);
  const logicOuterEdges = new THREE.EdgesGeometry(logicOuterBox);
  logicOuterBox.dispose();
  const logicInnerBox = new THREE.BoxGeometry(0.94, 0.22, 0.94);
  const logicInnerEdges = new THREE.EdgesGeometry(logicInnerBox);
  logicInnerBox.dispose();

  const infraBlock = new THREE.BoxGeometry(1.8, 0.28, 1.8);
  const infraBlockEdges = new THREE.EdgesGeometry(infraBlock);
  const infraFoot = new THREE.BoxGeometry(0.32, 0.1, 1.64);

  const coreOcta = new THREE.OctahedronGeometry(0.34, 0);
  const coreWireOcta = new THREE.OctahedronGeometry(0.45, 0);
  const coreWireEdges = new THREE.EdgesGeometry(coreWireOcta);
  coreWireOcta.dispose();

  return {
    shellEdges,
    shellPanelX,
    shellPanelXEdges,
    shellCornerRail,
    frontendPlate,
    frontendPlateEdges,
    frontendBar,
    frontendBarEdges,
    logicFrameZ,
    logicFrameX,
    logicOuterEdges,
    logicInnerEdges,
    infraBlock,
    infraBlockEdges,
    infraFoot,
    coreOcta,
    coreWireEdges,
  };
}

export function disposeCoreGeometries(geometries: CoreGeometries): void {
  Object.values(geometries).forEach((geometry) => {
    geometry.dispose();
  });
}
