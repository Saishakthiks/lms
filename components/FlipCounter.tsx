"use client";

import { useEffect, useState } from "react";

interface FlipCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

export default function FlipCounter({ value, duration = 2000, className = "" }: FlipCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    setIsFlipping(true);
    const startTime = Date.now();
    const startValue = displayValue;
    const diff = value - startValue;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      const current = Math.floor(startValue + diff * easeOutQuart);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsFlipping(false);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return (
    <div className={`relative ${className}`} style={{ perspective: "1000px" }}>
      <div
        className={`transition-transform duration-300 ${isFlipping ? "animate-flip" : ""}`}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {displayValue}
      </div>
      <style jsx>{`
        @keyframes flip {
          0%, 100% { transform: rotateX(0deg); }
          50% { transform: rotateX(180deg); }
        }
        .animate-flip {
          animation: flip 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
}
