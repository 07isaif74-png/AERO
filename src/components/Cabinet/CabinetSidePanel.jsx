import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import SneakerModel from '../SneakerViewer/SneakerModel.jsx';
import { PRODUCTS } from '../../data/products.js';

function MiniThumb({ product, active, onClick }) {
  return (
    <button
      className={`mini-slot${active ? ' active' : ''}`}
      onClick={onClick}
      aria-label={`Select ${product.name}`}
    >
      <div className="mini-canvas-wrap">
        <Canvas camera={{ position: [0, 0, 3.2], fov: 30 }} dpr={[1, 1.5]}>
          <color attach="background" args={['#ffffff']} />
          <ambientLight intensity={0.7} />
          <directionalLight position={[2, 3, 3]} intensity={1} />
          <Suspense fallback={null}>
            <SneakerModel
              url={product.model}
              targetSize={1.5}
              baseRotation={product.baseRotation}
              groundAlign={false}
              autoRotate
            />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>
      <span>{product.name}</span>
    </button>
  );
}

export default function CabinetSidePanel({ selectedId, onSelect }) {
  return (
    <div className="side-cabinet">
      {PRODUCTS.map((p) => (
        <MiniThumb
          key={p.id}
          product={p}
          active={p.id === selectedId}
          onClick={() => onSelect(p.id)}
        />
      ))}
    </div>
  );
}
