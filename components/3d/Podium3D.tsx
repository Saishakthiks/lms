"use client";

import { Canvas } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function PodiumBox({ position, color, emissive, height }: { position: [number, number, number]; color: string; emissive: string; height: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <Box ref={meshRef} args={[0.8, height, 0.8]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.6}
        metalness={0.8}
        roughness={0.2}
      />
    </Box>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, 5, 5]} intensity={0.5} />
      {/* Gold - 1st place */}
      <PodiumBox position={[0, 0.75, 0]} color="#ffd700" emissive="#ffd700" height={1.5} />
      {/* Silver - 2nd place */}
      <PodiumBox position={[-1.5, 0.5, 0]} color="#c0c0c0" emissive="#c0c0c0" height={1} />
      {/* Bronze - 3rd place */}
      <PodiumBox position={[1.5, 0.25, 0]} color="#cd7f32" emissive="#cd7f32" height={0.5} />
    </>
  );
}

export default function Podium3D() {
  return (
    <div className="w-full h-64">
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
