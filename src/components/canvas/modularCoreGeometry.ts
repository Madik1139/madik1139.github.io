import * as THREE from 'three';

export interface CoreGeometries {
  // Shell_Outer (3 interlocking 120° hexagonal armor shrouds matching solid 1:1)
  readonly shellHood: THREE.ExtrudeGeometry;
  readonly shellHoodEdges: THREE.EdgesGeometry;
  readonly shellHoodWire: THREE.EdgesGeometry;
  readonly shellRibNeg: THREE.ExtrudeGeometry;
  readonly shellRibNegEdges: THREE.EdgesGeometry;
  readonly shellRibNegWire: THREE.EdgesGeometry;
  readonly shellRibPos: THREE.ExtrudeGeometry;
  readonly shellRibPosEdges: THREE.EdgesGeometry;
  readonly shellRibPosWire: THREE.EdgesGeometry;
  readonly shellSpineFin: THREE.BoxGeometry;
  readonly shellSpineFinEdges: THREE.EdgesGeometry;

  // Layer_Frontend (beveled hex optical deck + stepped bezel crown + upper guide pins)
  readonly frontendDeck: THREE.ExtrudeGeometry;
  readonly frontendDeckEdges: THREE.EdgesGeometry;
  readonly frontendDeckWire: THREE.EdgesGeometry;
  readonly frontendCrown: THREE.ExtrudeGeometry;
  readonly frontendCrownEdges: THREE.EdgesGeometry;
  readonly frontendCrownWire: THREE.EdgesGeometry;
  readonly frontendLensCore: THREE.ExtrudeGeometry;
  readonly frontendLensCoreEdges: THREE.EdgesGeometry;
  readonly frontendLensCoreWire: THREE.EdgesGeometry;
  readonly frontendTab: THREE.BoxGeometry;
  readonly frontendTabEdges: THREE.EdgesGeometry;

  // Layer_Logic (hollow beveled hex bus chassis + radial bus ribs + 6 pin collars)
  readonly logicChassis: THREE.ExtrudeGeometry;
  readonly logicChassisEdges: THREE.EdgesGeometry;
  readonly logicChassisWire: THREE.EdgesGeometry;
  readonly logicBusRib: THREE.BoxGeometry;
  readonly logicBusRibEdges: THREE.EdgesGeometry;
  readonly logicPinCollar: THREE.CylinderGeometry;
  readonly logicPinCollarEdges: THREE.EdgesGeometry;

  // Layer_Infra (heavy beveled hex foundation + heatsink fins + underside mounting ring)
  readonly infraBase: THREE.ExtrudeGeometry;
  readonly infraBaseEdges: THREE.EdgesGeometry;
  readonly infraBaseWire: THREE.EdgesGeometry;
  readonly infraHeatsinkFin: THREE.BoxGeometry;
  readonly infraHeatsinkFinEdges: THREE.EdgesGeometry;
  readonly infraMountRing: THREE.ExtrudeGeometry;
  readonly infraMountRingEdges: THREE.EdgesGeometry;
  readonly infraMountRingWire: THREE.EdgesGeometry;
  readonly infraUndersideCap: THREE.ExtrudeGeometry;

  // Shared telescoping mechanical alignment guide pin (Frontend & Infra) + 6 clean axis lines
  readonly guidePin: THREE.CylinderGeometry;
  readonly guidePinEdges: THREE.EdgesGeometry;
  readonly guidePinAxesWire: THREE.BufferGeometry;

  // Core_Signal (faceted amber signal core + tilted hexagonal orbital gimbal)
  readonly coreCrystal: THREE.OctahedronGeometry;
  readonly coreCrystalEdges: THREE.EdgesGeometry;
  readonly coreGimbalRing: THREE.ExtrudeGeometry;
  readonly coreGimbalRingEdges: THREE.EdgesGeometry;
}

export interface RadialPlacement {
  readonly x: number;
  readonly z: number;
  readonly rotY: number;
}

const DEG_TO_RAD = Math.PI / 180;
const HEX_SQRT3_HALF = Math.sqrt(3) * 0.5;
const EDGE_THRESHOLD_DEG = 24;

/** 3 interlocking 120° armor shroud sector angles around Y */
export const SHELL_SECTOR_ANGLES: readonly number[] = [
  0,
  120 * DEG_TO_RAD,
  240 * DEG_TO_RAD,
];

function createRadialPlacements(
  anglesDeg: readonly number[],
  radius: number,
  rotationOffsetRad = 0
): readonly RadialPlacement[] {
  return anglesDeg.map((deg) => {
    const rad = deg * DEG_TO_RAD;
    return {
      x: Math.cos(rad) * radius,
      z: -Math.sin(rad) * radius,
      rotY: rad + rotationOffsetRad,
    };
  });
}

/** Upper 3 guide pins (0°, 120°, 240°) — offset from lower 3 so they telescope cleanly through Layer_Logic */
export const UPPER_PIN_PLACEMENTS: readonly RadialPlacement[] = createRadialPlacements(
  [0, 120, 240],
  0.72
);

/** Lower 3 guide pins (60°, 180°, 300°) */
export const LOWER_PIN_PLACEMENTS: readonly RadialPlacement[] = createRadialPlacements(
  [60, 180, 300],
  0.72
);

/** All 6 guide-pin receiving collars embedded in Layer_Logic */
export const LOGIC_COLLAR_PLACEMENTS: readonly RadialPlacement[] = createRadialPlacements(
  [0, 60, 120, 180, 240, 300],
  0.72
);

/** 6 flat-face normals (30°, 90°, ..., 330°) for bus ribs & heatsink fins */
export const HEX_FLAT_PLACEMENTS: readonly RadialPlacement[] = createRadialPlacements(
  [30, 90, 150, 210, 270, 330],
  0.822
);

/** 3 upper crown alignment brackets (0°, 120°, 240°) on Layer_Frontend */
export const FRONTEND_TAB_PLACEMENTS: readonly RadialPlacement[] = createRadialPlacements(
  [0, 120, 240],
  0.735
);

function createRegularHexShape(outerRadius: number, innerHoleRadius?: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }
  shape.closePath();

  if (innerHoleRadius !== undefined && innerHoleRadius > 0) {
    const hole = new THREE.Path();
    // Trace clockwise so Three.js cuts a clean hollow aperture
    for (let i = 5; i >= 0; i--) {
      const angle = (i * Math.PI) / 3;
      const x = Math.cos(angle) * innerHoleRadius;
      const y = Math.sin(angle) * innerHoleRadius;
      if (i === 5) {
        hole.moveTo(x, y);
      } else {
        hole.lineTo(x, y);
      }
    }
    hole.closePath();
    shape.holes.push(hole);
  }

  return shape;
}

function lerpHexEdge(
  radius: number,
  wingSign: -1 | 1,
  t: number
): readonly [number, number] {
  // Interpolates from V(0°) = (R, 0) toward V(±60°) = (0.5 R, ±(√3/2) R)
  const x = radius * (1 - 0.5 * t);
  const y = radius * (wingSign * HEX_SQRT3_HALF * t);
  return [x, y];
}

/**
 * Builds a counter-clockwise 120° hexagonal armor sector centered on +X (0°),
 * spanning `wingFraction` along both adjacent hex edges (leaving a uniform
 * technical expansion seam between the 3 interlocking sectors at Explode = 0%).
 */
function createHexSectorShape(
  innerRadius: number,
  outerRadius: number,
  wingFraction: number
): THREE.Shape {
  const [omx, omy] = lerpHexEdge(outerRadius, -1, wingFraction);
  const [opx, opy] = lerpHexEdge(outerRadius, 1, wingFraction);
  const [ipx, ipy] = lerpHexEdge(innerRadius, 1, wingFraction);
  const [imx, imy] = lerpHexEdge(innerRadius, -1, wingFraction);

  const shape = new THREE.Shape();
  shape.moveTo(omx, omy);
  shape.lineTo(outerRadius, 0);
  shape.lineTo(opx, opy);
  shape.lineTo(ipx, ipy);
  shape.lineTo(innerRadius, 0);
  shape.lineTo(imx, imy);
  shape.closePath();
  return shape;
}

/**
 * Builds one vertical structural bridge rib along the outer wing of a 120° shroud
 * sector, joining its upper and lower armor hoods across the equatorial viewport slot.
 */
function createSectorWingRibShape(
  innerRadius: number,
  outerRadius: number,
  wingSign: -1 | 1,
  tNear: number,
  tFar: number
): THREE.Shape {
  const [oNearX, oNearY] = lerpHexEdge(outerRadius, wingSign, tNear);
  const [oFarX, oFarY] = lerpHexEdge(outerRadius, wingSign, tFar);
  const [iFarX, iFarY] = lerpHexEdge(innerRadius, wingSign, tFar);
  const [iNearX, iNearY] = lerpHexEdge(innerRadius, wingSign, tNear);

  const shape = new THREE.Shape();
  if (wingSign === 1) {
    shape.moveTo(oNearX, oNearY);
    shape.lineTo(oFarX, oFarY);
    shape.lineTo(iFarX, iFarY);
    shape.lineTo(iNearX, iNearY);
  } else {
    shape.moveTo(oFarX, oFarY);
    shape.lineTo(oNearX, oNearY);
    shape.lineTo(iNearX, iNearY);
    shape.lineTo(iFarX, iFarY);
  }
  shape.closePath();
  return shape;
}

function extrudeCenteredY(
  shape: THREE.Shape,
  depth: number,
  bevelSize: number,
  bevelThickness: number
): THREE.ExtrudeGeometry {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0 && bevelThickness > 0,
    bevelSize,
    bevelThickness,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -depth * 0.5);
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function createCleanExtrudeWire(
  shape: THREE.Shape,
  depth: number,
  thresholdDeg = EDGE_THRESHOLD_DEG
): THREE.EdgesGeometry {
  const prism = extrudeCenteredY(shape, depth, 0, 0);
  const wire = new THREE.EdgesGeometry(prism, thresholdDeg);
  prism.dispose();
  return wire;
}

function createGuidePinAxesSegments(
  placements: readonly RadialPlacement[],
  halfHeight: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  for (const pos of placements) {
    positions.push(pos.x, -halfHeight, pos.z, pos.x, halfHeight, pos.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

export function createCoreGeometries(): CoreGeometries {
  // 1. Shell_Outer — 3 interlocking 120° hexagonal armor shrouds (1:1 wireframe & solid silhouette)
  const hoodShape = createHexSectorShape(1.02, 1.14, 0.94);
  const shellHood = extrudeCenteredY(hoodShape, 0.44, 0.02, 0.025);
  const shellHoodEdges = new THREE.EdgesGeometry(shellHood, EDGE_THRESHOLD_DEG);
  const shellHoodWire = createCleanExtrudeWire(hoodShape, 0.44);

  // Slightly inset radially by 0.004 so bridge ribs seat cleanly inside hood walls with zero Z-fighting
  const ribNegShape = createSectorWingRibShape(1.024, 1.136, -1, 0.74, 0.935);
  const shellRibNeg = extrudeCenteredY(ribNegShape, 0.34, 0.008, 0.01);
  const shellRibNegEdges = new THREE.EdgesGeometry(shellRibNeg, EDGE_THRESHOLD_DEG);
  const shellRibNegWire = createCleanExtrudeWire(ribNegShape, 0.34);

  const ribPosShape = createSectorWingRibShape(1.024, 1.136, 1, 0.74, 0.935);
  const shellRibPos = extrudeCenteredY(ribPosShape, 0.34, 0.008, 0.01);
  const shellRibPosEdges = new THREE.EdgesGeometry(shellRibPos, EDGE_THRESHOLD_DEG);
  const shellRibPosWire = createCleanExtrudeWire(ribPosShape, 0.34);

  const shellSpineFin = new THREE.BoxGeometry(0.055, 0.34, 0.075);
  const shellSpineFinEdges = new THREE.EdgesGeometry(shellSpineFin, EDGE_THRESHOLD_DEG);

  // 2. Layer_Frontend — Beveled hexagonal optical deck + stepped bezel crown + clean blueprint wire
  const frontendDeckShape = createRegularHexShape(0.92);
  const frontendDeck = extrudeCenteredY(frontendDeckShape, 0.2, 0.025, 0.025);
  const frontendDeckEdges = new THREE.EdgesGeometry(frontendDeck, EDGE_THRESHOLD_DEG);
  const frontendDeckWire = createCleanExtrudeWire(frontendDeckShape, 0.2);

  const frontendCrownShape = createRegularHexShape(0.66, 0.38);
  const frontendCrown = extrudeCenteredY(frontendCrownShape, 0.1, 0.02, 0.02);
  const frontendCrownEdges = new THREE.EdgesGeometry(frontendCrown, EDGE_THRESHOLD_DEG);
  const frontendCrownWire = createCleanExtrudeWire(frontendCrownShape, 0.1);

  const frontendLensCoreShape = createRegularHexShape(0.365);
  const frontendLensCore = extrudeCenteredY(frontendLensCoreShape, 0.036, 0.008, 0.008);
  const frontendLensCoreEdges = new THREE.EdgesGeometry(frontendLensCore, EDGE_THRESHOLD_DEG);
  const frontendLensCoreWire = createCleanExtrudeWire(frontendLensCoreShape, 0.036);

  const frontendTab = new THREE.BoxGeometry(0.16, 0.055, 0.09);
  const frontendTabEdges = new THREE.EdgesGeometry(frontendTab, EDGE_THRESHOLD_DEG);

  // 3. Layer_Logic — Slender hollow beveled hex bus chassis framing open equatorial signal window
  const logicChassisShape = createRegularHexShape(0.93, 0.56);
  const logicChassis = extrudeCenteredY(logicChassisShape, 0.15, 0.02, 0.02);
  const logicChassisEdges = new THREE.EdgesGeometry(logicChassis, EDGE_THRESHOLD_DEG);
  const logicChassisWire = createCleanExtrudeWire(logicChassisShape, 0.15);

  const logicBusRib = new THREE.BoxGeometry(0.055, 0.1, 0.38);
  const logicBusRibEdges = new THREE.EdgesGeometry(logicBusRib, EDGE_THRESHOLD_DEG);

  const logicPinCollar = new THREE.CylinderGeometry(0.068, 0.068, 0.22, 6);
  const logicPinCollarEdges = new THREE.EdgesGeometry(logicPinCollar, EDGE_THRESHOLD_DEG);

  // 4. Layer_Infra — Heavy beveled hex foundation + heatsink fins + stepped underside mounting ring
  const infraBaseShape = createRegularHexShape(0.93);
  const infraBase = extrudeCenteredY(infraBaseShape, 0.22, 0.025, 0.025);
  const infraBaseEdges = new THREE.EdgesGeometry(infraBase, EDGE_THRESHOLD_DEG);
  const infraBaseWire = createCleanExtrudeWire(infraBaseShape, 0.22);

  const infraHeatsinkFin = new THREE.BoxGeometry(0.05, 0.18, 0.42);
  const infraHeatsinkFinEdges = new THREE.EdgesGeometry(infraHeatsinkFin, EDGE_THRESHOLD_DEG);

  const infraMountRingShape = createRegularHexShape(0.7, 0.38);
  const infraMountRing = extrudeCenteredY(infraMountRingShape, 0.1, 0.02, 0.02);
  const infraMountRingEdges = new THREE.EdgesGeometry(infraMountRing, EDGE_THRESHOLD_DEG);
  const infraMountRingWire = createCleanExtrudeWire(infraMountRingShape, 0.1);

  const infraUndersideCap = extrudeCenteredY(createRegularHexShape(0.365), 0.04, 0.008, 0.008);

  // Shared telescoping mechanical alignment guide pin (hex cross-section) + 6 full-height datum axes
  const guidePin = new THREE.CylinderGeometry(0.034, 0.034, 0.62, 6);
  const guidePinEdges = new THREE.EdgesGeometry(guidePin, EDGE_THRESHOLD_DEG);
  const guidePinAxesWire = createGuidePinAxesSegments(LOGIC_COLLAR_PLACEMENTS, 0.53);

  // 5. Core_Signal — Sculpted prismatic crystal + tilted hexagonal orbital gimbal
  const coreCrystal = new THREE.OctahedronGeometry(0.265, 0);
  coreCrystal.scale(0.96, 1.08, 0.96);
  coreCrystal.computeVertexNormals();
  const coreCrystalEdges = new THREE.EdgesGeometry(coreCrystal, 15);

  const coreGimbalShape = createRegularHexShape(0.41, 0.36);
  const coreGimbalRing = extrudeCenteredY(coreGimbalShape, 0.03, 0.006, 0.006);
  const coreGimbalRingEdges = createCleanExtrudeWire(coreGimbalShape, 0.03);

  return {
    shellHood,
    shellHoodEdges,
    shellHoodWire,
    shellRibNeg,
    shellRibNegEdges,
    shellRibNegWire,
    shellRibPos,
    shellRibPosEdges,
    shellRibPosWire,
    shellSpineFin,
    shellSpineFinEdges,
    frontendDeck,
    frontendDeckEdges,
    frontendDeckWire,
    frontendCrown,
    frontendCrownEdges,
    frontendCrownWire,
    frontendLensCore,
    frontendLensCoreEdges,
    frontendLensCoreWire,
    frontendTab,
    frontendTabEdges,
    logicChassis,
    logicChassisEdges,
    logicChassisWire,
    logicBusRib,
    logicBusRibEdges,
    logicPinCollar,
    logicPinCollarEdges,
    infraBase,
    infraBaseEdges,
    infraBaseWire,
    infraHeatsinkFin,
    infraHeatsinkFinEdges,
    infraMountRing,
    infraMountRingEdges,
    infraMountRingWire,
    infraUndersideCap,
    guidePin,
    guidePinEdges,
    guidePinAxesWire,
    coreCrystal,
    coreCrystalEdges,
    coreGimbalRing,
    coreGimbalRingEdges,
  };
}

export function disposeCoreGeometries(geometries: CoreGeometries): void {
  Object.values(geometries).forEach((geometry) => {
    geometry.dispose();
  });
}
