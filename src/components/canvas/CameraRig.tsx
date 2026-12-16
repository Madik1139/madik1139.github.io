import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../../state/scrollStore';
import {
  createInterpolatedSceneState,
  interpolateKeyframes,
} from './sceneKeyframes';

interface CameraRigProps {
  readonly isMobile: boolean;
  readonly reducedMotion: boolean;
}

export function CameraRig({ isMobile, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const sampleRef = useRef(createInterpolatedSceneState());
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const sample = interpolateKeyframes(
      scrollState.progress,
      isMobile,
      sampleRef.current
    );

    const pointerInfluence = isMobile || reducedMotion ? 0 : 0.24;
    const targetX = sample.cameraX + scrollState.pointer.x * pointerInfluence;
    const targetY = sample.cameraY + scrollState.pointer.y * (pointerInfluence * 0.7);
    const targetZ = sample.cameraZ;

    if (reducedMotion) {
      camera.position.set(targetX, targetY, targetZ);
      lookTargetRef.current.set(sample.objectOffsetX * 0.25, sample.objectOffsetY * 0.4, 0);
      camera.lookAt(lookTargetRef.current);
      return;
    }

    const damping = 5.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, damping, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, damping, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, damping, dt);

    lookTargetRef.current.x = THREE.MathUtils.damp(
      lookTargetRef.current.x,
      sample.objectOffsetX * 0.22,
      damping,
      dt
    );
    lookTargetRef.current.y = THREE.MathUtils.damp(
      lookTargetRef.current.y,
      sample.objectOffsetY * 0.35,
      damping,
      dt
    );
    lookTargetRef.current.z = 0;

    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
