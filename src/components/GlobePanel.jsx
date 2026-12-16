import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Globe2, Radio } from 'lucide-react';
import * as THREE from 'three';

function PlanetCore() {
  const group = useRef(null);
  const cloud = useRef(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
    if (cloud.current) cloud.current.rotation.y -= delta * 0.035;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#0d557c" metalness={0.62} roughness={0.42} emissive="#06324c" emissiveIntensity={0.65} />
      </mesh>
      <mesh scale={1.012}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#79eaff" wireframe transparent opacity={0.12} />
      </mesh>
      <group ref={cloud}>
        <mesh rotation={[0.4, 0.3, 0.2]} position={[0.15, 0.24, 0.83]} scale={[0.42, 0.2, 0.06]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial color="#4bd6b0" emissive="#147e79" emissiveIntensity={0.45} roughness={0.8} />
        </mesh>
        <mesh rotation={[-0.5, -0.2, -0.35]} position={[-0.43, -0.28, 0.76]} scale={[0.22, 0.38, 0.055]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial color="#54c9a5" emissive="#147e79" emissiveIntensity={0.35} roughness={0.8} />
        </mesh>
      </group>
      <mesh scale={1.075}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#35cfff" transparent opacity={0.075} side={THREE.BackSide} />
      </mesh>
      <mesh rotation={[Math.PI / 2.35, 0.2, 0.25]}>
        <torusGeometry args={[1.32, 0.006, 8, 120]} />
        <meshBasicMaterial color="#62e5ff" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, 0.7, -0.35]}>
        <torusGeometry args={[1.42, 0.003, 8, 120]} />
        <meshBasicMaterial color="#9c8cff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function GlobeScene() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 2, 4]} intensity={2.2} color="#8ceeff" />
      <pointLight position={[-3, -2, -2]} intensity={1.1} color="#7b79ff" />
      <PlanetCore />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.45} />
    </>
  );
}

export default function GlobePanel() {
  return (
    <section className="glass world-card">
      <div className="section-head">
        <div><small className="eyebrow">YOUR WORLD</small><h3>Explore the world</h3></div>
        <Globe2 size={18} />
      </div>
      <div className="globe-wrap globe-3d" role="img" aria-label="Interactive 3D globe simulation">
        <Suspense fallback={<div className="globe-fallback" />}>
          <Canvas camera={{ position: [0, 0, 3.55], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
            <GlobeScene />
          </Canvas>
        </Suspense>
        <span className="globe-orbit-label"><i /> ORBITAL VIEW</span>
      </div>
      <div className="online-line"><i /> <Radio size={11} /> Local 3D simulation · Live data not connected</div>
      <div className="world-stats">
        <div><b>195</b><small>Countries</small></div>
        <div><b>8.2B</b><small>People</small></div>
        <div><b>24/7</b><small>Access</small></div>
      </div>
    </section>
  );
}
