import * as THREE from 'three';

export interface CoreGeometries {
  readonly shellFrame: THREE.BoxGeometry;
  readonly shellEdges: THREE.EdgesGeometry;
  readonly shellPanelX: THREE.BoxGeometry;
  readonly shellPanelXEdges: THREE.EdgesGeometry;
  readonly shellCornerRail: THREE.BoxGeometry;
  readonly frontendPlate: THREE.BoxGeometry;
  readonly frontendPlateEdges: THREE.EdgesGeometry;
  readonly frontendBar: THREE.BoxGeometry;
  readonly logicPlate: THREE.BoxGeometry;
  readonly logicPlateEdges: THREE.EdgesGeometry;
  readonly logicBus: THREE.BoxGeometry;
  readonly infraBlock: THREE.BoxGeometry;
  readonly infraBlockEdges: THREE.EdgesGeometry;
  readonly infraFoot: THREE.BoxGeometry;
  readonly coreOcta: THREE.OctahedronGeometry;
  readonly coreWireOcta: THREE.OctahedronGeometry;
  readonly coreWireEdges: THREE.EdgesGeometry;
}

export const SHELL_CORNER_POSITIONS: readonly (readonly [number, number, number])[] = [
  [-1.02, 0, -1.02],
  [1.02, 0, -1.02],
  [-1.02, 0, 1.02],
  [1.02, 0, 1.02],
];

export function createCoreGeometries(): CoreGeometries {
  const shellFrame = new THREE.BoxGeometry(2.15, 1.85, 2.15);
  const shellEdges = new THREE.EdgesGeometry(shellFrame);

  const shellPanelX = new THREE.BoxGeometry(0.1, 1.56, 1.78);
  const shellPanelXEdges = new THREE.EdgesGeometry(shellPanelX);
  const shellCornerRail = new THREE.BoxGeometry(0.12, 1.86, 0.12);

  const frontendPlate = new THREE.BoxGeometry(1.76, 0.24, 1.76);
  const frontendPlateEdges = new THREE.EdgesGeometry(frontendPlate);
  const frontendBar = new THREE.BoxGeometry(1.24, 0.06, 0.18);

  const logicPlate = new THREE.BoxGeometry(1.62, 0.28, 1.62);
  const logicPlateEdges = new THREE.EdgesGeometry(logicPlate);
  const logicBus = new THREE.BoxGeometry(1.68, 0.08, 0.14);

  const infraBlock = new THREE.BoxGeometry(1.82, 0.34, 1.82);
  const infraBlockEdges = new THREE.EdgesGeometry(infraBlock);
  const infraFoot = new THREE.BoxGeometry(0.36, 0.12, 1.68);

  const coreOcta = new THREE.OctahedronGeometry(0.42, 0);
  const coreWireOcta = new THREE.OctahedronGeometry(0.56, 0);
  const coreWireEdges = new THREE.EdgesGeometry(coreWireOcta);

  return {
    shellFrame,
    shellEdges,
    shellPanelX,
    shellPanelXEdges,
    shellCornerRail,
    frontendPlate,
    frontendPlateEdges,
    frontendBar,
    logicPlate,
    logicPlateEdges,
    logicBus,
    infraBlock,
    infraBlockEdges,
    infraFoot,
    coreOcta,
    coreWireOcta,
    coreWireEdges,
  };
}

export function disposeCoreGeometries(geometries: CoreGeometries): void {
  Object.values(geometries).forEach((geometry) => {
    geometry.dispose();
  });
}
