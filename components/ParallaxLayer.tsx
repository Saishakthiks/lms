"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  depth: number; // 1 = foreground (subtle), 2 = midground, 3 = background (most movement)
  className?: string;
}

export default function ParallaxLayer({ children, depth, className = "" }: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      // Calculate offset from center
      const offsetX = (e.clientX - centerX) / centerX;
      const offsetY = (e.clientY - centerY) / centerY;

      // Scale movement based on depth
      const movementScale = depth === 1 ? 3 : depth === 2 ? 12 : 30;
      targetX = offsetX * movementScale;
      targetY = offsetY * movementScale;
    };

    const animate = () => {
      // Smooth lerp animation
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [depth]);

  return (
    <div
      ref={layerRef}
      className={className}
      style={{
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
