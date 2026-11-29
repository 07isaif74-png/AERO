import React, { Suspense, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import SneakerModel from './SneakerModel.jsx';

const Viewer = forwardRef(function Viewer({ product }, ref) {
  const controlsRef = useRef();
  const [autoRotate, setAutoRotate] = useState(false);
  const dragStart = useRef(null);

  // Click the sneaker (no drag) to toggle a gentle auto-spin on/off;
  // dragging still freely rotates it as before.
  function handlePointerDown(e) {
    dragStart.current = [e.clientX, e.clientY];
  }
  function handlePointerUp(e) {
    if (!dragStart.current) return;
    const [sx, sy] = dragStart.current;
    const moved = Math.hypot(e.clientX - sx, e.clientY - sy);
    dragStart.current = null;
    if (moved < 5) setAutoRotate((r) => !r);
  }

  useImperativeHandle(ref, () => ({
    reset: () => controlsRef.current?.reset(),
    zoomIn: () => dolly(-1.2),
    zoomOut: () => dolly(1.2),
  }));

  function dolly(delta) {
    const controls = controlsRef.current;
    if (!controls) return;
    const cam = controls.object;
    const dir = cam.position.clone().sub(controls.target).normalize();
    const newPos = cam.position
      .clone()
      .add(dir.multiplyScalar(delta));
    const dist = newPos.distanceTo(controls.target);
    if (dist > 2 && dist < 10) cam.position.copy(newPos);
  }

  return (
    <div
      className="viewer-canvas-wrap"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.3, 4.2], fov: 32 }}>
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.3}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.4} />
        <Suspense fallback={null}>
          <SneakerModel
            key={product.id}
            url={product.model}
            targetSize={2.6}
            baseRotation={product.baseRotation}
            groundAlign={false}
          />
          <ContactShadows position={[0, -1.3, 0]} opacity={0.5} blur={2.2} far={3} />
          <Environment preset="studio" />
        </Suspense>
        {/* Drag to rotate only — scroll wheel zoom disabled per spec */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={false}
          autoRotate={autoRotate}
          autoRotateSpeed={2.2}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.6}
        />
      </Canvas>
    </div>
  );
});

export default Viewer;
