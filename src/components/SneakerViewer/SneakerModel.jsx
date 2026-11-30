import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Loads one of the 4 GLB files you supplied (public/models/*.glb) and
 * normalizes its scale/centering so every model — regardless of its
 * original export size — fits the same shelf slot or viewer frame while
 * keeping its real proportions intact.
 */
export default function SneakerModel({
  url,
  targetSize = 1,
  autoRotate = false,
  rotationY = 0,
  // Every GLB was exported with its own arbitrary "up"/"forward" axis —
  // that's why some sneakers were floating sideways or upside down.
  // These correct each model's own orientation BEFORE our scale/rotateY
  // is applied, so it always lands sole-down, nose-forward.
  baseRotation = [0, 0, 0],
  groundAlign = true,
  ...props
}) {
  const group = useRef();
  const { scene } = useGLTF(url);

  // Clone so the same cached GLTF can be reused in the cabinet AND the
  // large viewer simultaneously without the two instances fighting
  // over transforms.
  const cloned = useMemo(() => scene.clone(true), [scene]);

  const { scale, offset } = useMemo(() => {
    // Measure the box AFTER applying the orientation fix, so scale and
    // ground-alignment are computed for the corrected pose, not the raw
    // (often sideways) export pose.
    const probe = cloned.clone(true);
    probe.rotation.set(...baseRotation);
    probe.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(probe);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const s = targetSize / maxDim;
    // Center on X/Z always; on Y either center, or rest the sole on y=0
    // (shelf / floor level) so it doesn't float mid-air.
    const yOffset = groundAlign ? -box.min.y : -center.y;
    return { scale: s, offset: new THREE.Vector3(-center.x, yOffset, -center.z) };
  }, [cloned, targetSize, baseRotation, groundAlign]);

  useEffect(() => {
    cloned.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [cloned]);

  useFrame((_, delta) => {
    if (autoRotate && group.current) group.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={group} rotation-y={rotationY} {...props}>
      <group scale={scale} position={[offset.x * scale, offset.y * scale, offset.z * scale]}>
        <group rotation={baseRotation}>
          <primitive object={cloned} />
        </group>
      </group>
    </group>
  );
}

// Preload all 4 supplied models up front for instant cabinet + viewer swaps.
// Paths are built from BASE_URL so they resolve correctly whether the app
// is served at "/" (default) or under a sub-path like "/AERO/" (see
// vite.config.js `base`), both in dev and in a production build.
const MODELS_BASE = `${import.meta.env.BASE_URL}models/`;
useGLTF.preload(`${MODELS_BASE}Nike_Air_Jordan_1_Mid_Mystic_Navy_Mint_Foam_white.glb`);
useGLTF.preload(`${MODELS_BASE}Air_Jordan_1_High_Lost.glb`);
useGLTF.preload(`${MODELS_BASE}Jordan_sneaker.glb`);
useGLTF.preload(`${MODELS_BASE}Air_Jordans.glb`);
