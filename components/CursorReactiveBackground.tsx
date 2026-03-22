"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useEffect, Suspense } from "react";
import * as THREE from "three";

// Custom shader for cursor-reactive particles
const particleVertexShader = `
  uniform vec2 uMouse;
  uniform float uTime;
  attribute vec3 aOriginalPosition;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;

  void main() {
    vColor = aColor;

    vec3 pos = aOriginalPosition;

    // Calculate distance from mouse (in normalized device coordinates)
    vec2 mouseNDC = uMouse * 2.0 - 1.0;
    vec3 mousePos3D = vec3(mouseNDC * 10.0, 0.0);

    float dist = distance(pos.xy, mousePos3D.xy);
    float pushStrength = 1.0 / (dist * 0.1 + 0.1);
    pushStrength = clamp(pushStrength, 0.0, 5.0);

    // Push particles away from cursor in 3D space
    vec3 pushDir = normalize(pos - mousePos3D);
    pos += pushDir * pushStrength * 2.0;

    // Add subtle wave motion
    pos.z += sin(uTime * 0.5 + pos.x * 0.1) * 0.3;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const particleFragmentShader = `
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = 1.0 - (dist * 2.0);
    alpha = pow(alpha, 2.0);

    gl_FragColor = vec4(vColor, alpha * 0.8);
  }
`;

function CursorReactiveParticles({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const pointsRef = useRef<THREE.Points>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const particleCount = 3000;

  const { positions, originalPositions, sizes, colors } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Spread particles in 3D space
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 30;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      originalPositions[i3] = x;
      originalPositions[i3 + 1] = y;
      originalPositions[i3 + 2] = z;

      sizes[i] = Math.random() * 4 + 1;

      // Blue to violet spectrum
      const colorMix = Math.random();
      colors[i3] = 0.0 + colorMix * 0.48; // R
      colors[i3 + 1] = 0.83 - colorMix * 0.35; // G
      colors[i3 + 2] = 1.0; // B
    }

    return { positions, originalPositions, sizes, colors };
  }, []);

  useFrame((state) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uMouse.value.set(mousePosition.x, mousePosition.y);
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }

    // Slowly rotate the entire particle field
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aOriginalPosition"
          count={particleCount}
          array={originalPositions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aColor"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={shaderRef}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uTime: { value: 0 },
        }}
      />
    </points>
  );
}

export default function CursorReactiveBackground({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
        <Suspense fallback={null}>
          <CursorReactiveParticles mousePosition={mousePosition} />
        </Suspense>
      </Canvas>
    </div>
  );
}
