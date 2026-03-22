"use client";

import { useEffect, useState, useRef } from "react";

interface CursorPosition {
  x: number;
  y: number;
}

interface TrailDot {
  x: number;
  y: number;
  opacity: number;
}

export default function CustomCursor() {
  const [position, setPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const [isClicking, setIsClicking] = useState(false);
  const trailLength = 12;
  const rafRef = useRef<number>();

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const updateCursor = () => {
      setPosition({ x: lastX, y: lastY });

      setTrail((prevTrail) => {
        const newTrail = [
          { x: lastX, y: lastY, opacity: 1 },
          ...prevTrail.slice(0, trailLength - 1).map((dot, i) => ({
            ...dot,
            opacity: 1 - (i + 1) / trailLength,
          })),
        ];
        return newTrail;
      });

      rafRef.current = requestAnimationFrame(updateCursor);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    rafRef.current = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Trail dots */}
      {trail.map((dot, i) => (
        <div
          key={i}
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: `${dot.x}px`,
            top: `${dot.y}px`,
            width: `${20 - i * 1.5}px`,
            height: `${20 - i * 1.5}px`,
            transform: "translate(-50%, -50%)",
            opacity: dot.opacity * 0.6,
            background: `radial-gradient(circle, rgba(0, 212, 255, ${dot.opacity}) 0%, transparent 70%)`,
            borderRadius: "50%",
            transition: "all 0.1s ease-out",
          }}
        />
      ))}

      {/* Main cursor */}
      <div
        className="fixed pointer-events-none z-[10000]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "20px",
          height: "20px",
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.8 : 1})`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0, 212, 255, 1) 0%, rgba(0, 212, 255, 0.3) 50%, transparent 100%)",
            boxShadow: "0 0 20px rgba(0, 212, 255, 0.8), 0 0 40px rgba(0, 212, 255, 0.4)",
          }}
        />
      </div>

      {/* Click ripple */}
      {isClicking && (
        <div
          className="fixed pointer-events-none z-[9998] animate-ping"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: "40px",
            height: "40px",
            transform: "translate(-50%, -50%)",
            border: "2px solid rgba(0, 212, 255, 0.6)",
            borderRadius: "50%",
          }}
        />
      )}
    </>
  );
}
