"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

export default function ScrollReveal3D({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, rotateX: 90, z: -200 }}
      animate={isInView ? { opacity: 1, rotateX: 0, z: 0 } : { opacity: 0, rotateX: 90, z: -200 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {children}
    </motion.div>
  );
}
