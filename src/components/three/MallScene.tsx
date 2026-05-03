'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

function GoldDiamond() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.8}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#C8A951"
          metalness={0.9}
          roughness={0.1}
          emissive="#8A6F17"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function GoldRing({ radius, speed, yOffset }: { radius: number; speed: number; yOffset: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * speed) * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.5;
      meshRef.current.position.y = yOffset + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, yOffset, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial
        color="#C8A951"
        metalness={1}
        roughness={0.2}
        emissive="#FFD966"
        emissiveIntensity={0.2}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C8A951"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingBuilding() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Main building block */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3, 1, 2]} />
        <MeshDistortMaterial
          color="#1A1F30"
          metalness={0.8}
          roughness={0.3}
          distort={0.05}
          speed={2}
        />
      </mesh>
      {/* Glass facade */}
      <mesh position={[0, 0.5, 1.01]}>
        <planeGeometry args={[2.8, 0.8]} />
        <meshStandardMaterial
          color="#C8A951"
          metalness={1}
          roughness={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>
      {/* Tower left */}
      <mesh position={[-1, 1.2, 0]}>
        <boxGeometry args={[0.8, 1.4, 0.8]} />
        <meshStandardMaterial
          color="#0F1219"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>
      {/* Tower right */}
      <mesh position={[1, 1.5, 0]}>
        <boxGeometry args={[0.8, 2, 0.8]} />
        <meshStandardMaterial
          color="#0F1219"
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>
      {/* Gold accent lines */}
      {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 0.01, 1.02]}>
          <planeGeometry args={[0.01, 0.9]} />
          <meshStandardMaterial
            color="#FFD966"
            emissive="#FFD966"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function MallScene({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#FFD966" />
        <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#C8A951" />
        <pointLight position={[0, 3, 0]} intensity={0.8} color="#FFD966" distance={10} />

        <GoldDiamond />
        <GoldRing radius={2.5} speed={0.3} yOffset={0} />
        <GoldRing radius={3.2} speed={0.2} yOffset={0.3} />
        <GoldRing radius={3.8} speed={0.15} yOffset={-0.2} />
        <FloatingBuilding />
        <ParticleField />

        <Sparkles
          count={50}
          scale={8}
          size={2}
          speed={0.4}
          color="#C8A951"
          opacity={0.5}
        />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
