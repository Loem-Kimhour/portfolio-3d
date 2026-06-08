import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text3D, Center, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import { useRef, useMemo, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingOrb({ position, color, speed = 1, distort = 0.4, size = 0.8 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
      ref.current.rotation.y += 0.005 * speed;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} position={position} scale={size}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={0.4} distort={distort} roughness={0.2} metalness={0.9} wireframe={false} />
      </mesh>
    </Float>
  );
}

function GlowRing({ position, color, size = 2 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z += 0.003;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[size, 0.02, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} toneMapped={false} />
    </mesh>
  );
}

function Particles({ count = 500 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, [count]);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0003;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00ffff" size={0.04} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export default function ThreeCanvas() {
  return (
    <Canvas
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#08080f']} />
      <fog attach="fog" args={['#08080f', 8, 30]} />

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#00ffff" />
      <pointLight position={[-5, -3, 3]} intensity={1.5} color="#a855f7" />
      <pointLight position={[0, 5, -5]} intensity={1} color="#f59e0b" />

      {/* Starfield */}
      <Stars count={4000} size={0.015} fade speed={0.5} depth={50} />

      {/* Floating particles */}
      <Particles count={600} />

      {/* Central glowing orb */}
      <FloatingOrb position={[0, 0, 0]} color="#00ffff" speed={0.8} distort={0.3} size={1.2} />

      {/* Orbiting orbs */}
      <FloatingOrb position={[-3, 1.5, -1]} color="#a855f7" speed={1.2} distort={0.6} size={0.5} />
      <FloatingOrb position={[3, -1, -2]} color="#f59e0b" speed={1} distort={0.5} size={0.6} />
      <FloatingOrb position={[1.5, 2.5, -3]} color="#ec4899" speed={1.4} distort={0.3} size={0.4} />
      <FloatingOrb position={[-2, -2, -1]} color="#10b981" speed={0.9} distort={0.5} size={0.45} />

      {/* Glow rings */}
      <GlowRing position={[0, 0, 0]} color="#00ffff" size={2.5} />
      <GlowRing position={[0, 0, -0.5]} color="#a855f7" size={3} />
    </Canvas>
  );
}
