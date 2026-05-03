'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group>
      {/* Solid sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial
          color="#0F1219"
          metalness={0.5}
          roughness={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[2.01, 24, 24]} />
        <meshStandardMaterial
          color="#C8A951"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  );
}

function ConnectionLines() {
  const groupRef = useRef<THREE.Group>(null);

  // Simulated connection points (lat/long converted to 3D)
  const connections = useMemo(() => {
    const points: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    const center = new THREE.Vector3(0, 0, 2); // Mall of America approximate position

    // Generate random connection arcs
    for (let i = 0; i < 12; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 2;
      const end = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      points.push({ start: center, end });
    }
    return points;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {connections.map((conn, i) => {
        const mid = new THREE.Vector3()
          .addVectors(conn.start, conn.end)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(3);

        const curve = new THREE.QuadraticBezierCurve3(conn.start, mid, conn.end);
        const curvePoints = curve.getPoints(20);
        const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);

        return (
          <line key={i}>
            <bufferGeometry attach="geometry" {...geometry} />
            <lineBasicMaterial
              attach="material"
              color="#C8A951"
              transparent
              opacity={0.2}
            />
          </line>
        );
      })}

      {/* Glowing dots at connection points */}
      {connections.map((conn, i) => (
        <Float key={`dot-${i}`} speed={2} floatIntensity={0.3}>
          <mesh position={conn.end}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color="#FFD966"
              emissive="#FFD966"
              emissiveIntensity={2}
            />
          </mesh>
        </Float>
      ))}

      {/* Center point (Mall of America) */}
      <mesh position={[0, 0, 2]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color="#FFD966"
          emissive="#FFD966"
          emissiveIntensity={3}
        />
      </mesh>
    </group>
  );
}

export default function GlobeVisualization({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 3, 5]} intensity={0.8} color="#C8A951" />
        <pointLight position={[-3, 2, 4]} intensity={0.5} color="#FFD966" />

        <Globe />
        <ConnectionLines />

        <Sparkles
          count={30}
          scale={6}
          size={1.5}
          speed={0.3}
          color="#C8A951"
          opacity={0.3}
        />
      </Canvas>
    </div>
  );
}
