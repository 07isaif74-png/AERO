import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import SneakerModel from '../SneakerViewer/SneakerModel.jsx';
import { PRODUCTS } from '../../data/products.js';

// Shelf x/y-positions inside the black cabinet (2 shelves x 2 slots).
// y is where each sneaker's SOLE rests (groundAlign in SneakerModel docks
// the model's lowest point to this plane), lined up with the physical
// mid-shelf board (y=-0.12) and the cabinet floor.
const SLOTS = [
  { x: -1.5, y: -0.05, z: 0.1 },
  { x: 1.5, y: -0.05, z: 0.1 },
  { x: -1.5, y: -1.78, z: 0.1 },
  { x: 1.5, y: -1.78, z: 0.1 },
];

export default function Cabinet({ onSelect, selectedId }) {
  return (
    <div className="cabinet-stage">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 7.5], fov: 32 }}
      >
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.3} />

        {/* No solid backdrop panel — just floating shelf boards, one per row,
            set well clear in Z of any sneaker's 360° rotation swing. */}
        <group>
          <mesh position={[0, -0.12, -0.6]} receiveShadow>
            <boxGeometry args={[4.3, 0.04, 1.6]} />
            <meshStandardMaterial color="#121212" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, -1.85, -0.6]} receiveShadow>
            <boxGeometry args={[4.3, 0.04, 1.6]} />
            <meshStandardMaterial color="#121212" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>

        <Suspense fallback={null}>
          {PRODUCTS.map((p, i) => (
            <group
              key={p.id}
              position={[SLOTS[i].x, SLOTS[i].y, SLOTS[i].z]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(p.id);
              }}
            >
              <SneakerModel
                url={p.model}
                targetSize={1.3}
                baseRotation={p.baseRotation}
                rotationY={0.4}
                autoRotate
              />
            </group>
          ))}
          <ContactShadows position={[0, -1.35, 0]} opacity={0.5} blur={2} far={2} />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
      <p className="cabinet-caption">Select a pair to inspect it in 3D</p>
    </div>
  );
}
