import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, Sparkles, MeshReflectorMaterial, OrbitControls } from '@react-three/drei';
import { Activity, ArrowUpRight, Cpu, ShieldCheck, Sparkles as SparkIcon } from 'lucide-react';
import * as THREE from 'three';

function Eye({ position }) {
  return <group position={position}>
    <mesh><sphereGeometry args={[0.075, 24, 24]} /><meshBasicMaterial color="#071525" /></mesh>
    <mesh position={[0, 0, 0.052]}><sphereGeometry args={[0.035, 16, 16]} /><meshBasicMaterial color="#8df5ff" /></mesh>
    <pointLight color="#51dcff" intensity={0.35} distance={0.5} />
  </group>;
}

function AndroidAgent() {
  const root = useRef(null);
  const halo = useRef(null);
  useFrame((state, delta) => {
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, Math.sin(state.clock.elapsedTime * 0.42) * 0.24, 2.2, delta);
      root.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.055;
    }
    if (halo.current) halo.current.rotation.z += delta * 0.22;
  });

  const metal = new THREE.MeshStandardMaterial({ color: '#b9d7e6', metalness: 0.88, roughness: 0.22 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: '#10273c', metalness: 0.82, roughness: 0.28 });
  const glow = new THREE.MeshBasicMaterial({ color: '#5eeaff' });

  return <group>
    <group ref={halo} position={[0, 0.2, -0.65]}>
      <mesh rotation={[Math.PI / 2.8, 0.15, 0]}><torusGeometry args={[1.18, 0.009, 8, 140]} /><meshBasicMaterial color="#5eeaff" transparent opacity={0.68} /></mesh>
      <mesh rotation={[Math.PI / 2.2, 0.8, 0.3]}><torusGeometry args={[1.32, 0.005, 8, 140]} /><meshBasicMaterial color="#9d8aff" transparent opacity={0.52} /></mesh>
    </group>
    <group ref={root}>
      <Float speed={1.1} rotationIntensity={0.035} floatIntensity={0.12}>
        {/* Neck and shoulder chassis */}
        <mesh position={[0, -0.12, 0]} material={darkMetal}><cylinderGeometry args={[0.19, 0.22, 0.34, 32]} /></mesh>
        <mesh position={[0, -0.62, 0]} material={metal}><capsuleGeometry args={[0.49, 0.55, 8, 24]} /></mesh>
        <mesh position={[0, -0.55, 0.37]} material={darkMetal}><boxGeometry args={[0.52, 0.38, 0.12, 4, 4, 2]} /></mesh>
        <mesh position={[0, -0.55, 0.445]} material={glow}><octahedronGeometry args={[0.105, 1]} /></mesh>
        <pointLight position={[0, -0.55, 0.7]} color="#4ce5ff" intensity={1.2} distance={2} />
        {/* Shoulder armor */}
        {[-1, 1].map((side) => <group key={side} position={[side * 0.57, -0.31, 0]}>
          <mesh rotation={[0, 0, side * -0.18]} material={metal}><sphereGeometry args={[0.27, 28, 20]} /></mesh>
          <mesh position={[0, -0.27, 0]} material={darkMetal}><cylinderGeometry args={[0.12, 0.16, 0.45, 20]} /></mesh>
          <mesh position={[0, -0.03, 0.2]} material={glow}><boxGeometry args={[0.12, 0.025, 0.025]} /></mesh>
        </group>)}
        {/* Head assembly */}
        <mesh position={[0, 0.53, 0]} material={darkMetal}><sphereGeometry args={[0.43, 40, 32]} /></mesh>
        <mesh position={[0, 0.5, 0.31]} scale={[0.86, 0.73, 0.34]} material={metal}><sphereGeometry args={[0.42, 40, 32]} /></mesh>
        <mesh position={[0, 0.42, 0.58]} material={darkMetal}><boxGeometry args={[0.58, 0.17, 0.07]} /></mesh>
        <Eye position={[-0.16, 0.43, 0.635]} />
        <Eye position={[0.16, 0.43, 0.635]} />
        <mesh position={[0, 0.18, 0.55]} material={darkMetal}><boxGeometry args={[0.19, 0.035, 0.06]} /></mesh>
        {/* Crown details */}
        <mesh position={[0, 0.91, 0]} material={metal}><boxGeometry args={[0.32, 0.055, 0.26]} /></mesh>
        <mesh position={[0, 0.96, 0]} material={glow}><boxGeometry args={[0.12, 0.018, 0.12]} /></mesh>
        {[-1, 1].map((side) => <mesh key={side} position={[side * 0.43, 0.48, 0]} rotation={[0, 0, side * 0.2]} material={glow}><boxGeometry args={[0.045, 0.2, 0.08]} /></mesh>)}
      </Float>
    </group>
    <Sparkles count={38} scale={[2.8, 3.2, 1.5]} size={2.2} speed={0.25} color="#85eaff" opacity={0.75} />
  </group>;
}

function AgentScene() {
  return <>
    <ambientLight intensity={1.1} />
    <directionalLight position={[4, 5, 5]} intensity={2.5} color="#d9f7ff" />
    <pointLight position={[-3, 1, 2]} intensity={3.2} color="#2bcaff" />
    <pointLight position={[2, -2, -2]} intensity={2.2} color="#8b6cff" />
    <AndroidAgent />
    <ContactShadows position={[0, -1.48, 0]} opacity={0.42} scale={3.5} blur={2.4} far={2.2} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.53, 0]}>
      <circleGeometry args={[1.55, 80]} />
      <MeshReflectorMaterial blur={[180, 70]} resolution={256} mixBlur={1} mixStrength={0.55} roughness={0.9} depthScale={0.5} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#0b2639" metalness={0.5} mirror={0.45} />
    </mesh>
    <Environment preset="city" />
    <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * 0.36} maxPolarAngle={Math.PI * 0.64} rotateSpeed={0.55} />
  </>;
}

export default function AgentHero({ onStart = () => {} }) {
  return <section className="hero-card hero-3d">
    <div className="hero-grid" />
    <div className="hero-copy">
      <span className="eyebrow">STONIC INTELLIGENCE · ST-01</span>
      <h2>Beyond an assistant.<br /><em>Your digital presence.</em></h2>
      <p>A new interface for ideas, knowledge, and intelligent workflows.</p>
      <button className="primary-btn" onClick={onStart}><SparkIcon size={16} /> Enter workspace <ArrowUpRight size={14} /></button>
      <div className="hero-trust"><span><ShieldCheck size={12} /> PRIVATE BY DESIGN</span><span><Cpu size={12} /> ST-01 CORE</span></div>
    </div>
    <div className="holo-stage hero-canvas" role="img" aria-label="Animated 3D Stonic AI android avatar">
      <Suspense fallback={<div className="avatar-loading" />}>
        <Canvas camera={{ position: [0, 0.12, 4.2], fov: 36 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
          <AgentScene />
        </Canvas>
      </Suspense>
      <div className="holo-label"><span className="live-dot" /> 3D AGENT · ST-01</div>
    </div>
    <div className="hero-corner"><Activity size={12} /> NEURAL CORE <span>ONLINE</span></div>
    <div className="hero-scanline" />
  </section>;
}
