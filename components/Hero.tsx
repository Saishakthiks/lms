"use client";

import Link from "next/link";
import StatsCard from "./StatsCard";
import TextReveal from "./TextReveal";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const FloatingShapes = dynamic(() => import("./3d/FloatingShapes"), {
  ssr: false,
});

const stats = [
  { value: "5+", label: "Expert Courses" },
  { value: "500K+", label: "Students Enrolled" },
  { value: "4.7", label: "Average Rating" },
  { value: "100%", label: "Free to Try" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      {/* 3D Floating Shapes Background */}
      <FloatingShapes />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32 w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-full glass px-4 py-1.5 text-sm font-medium text-[#00d4ff] neon-glow-blue"
            >
              Learn at your own pace
            </motion.span>
            <TextReveal
              text="Skills for your present and your future."
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              delay={0.3}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 max-w-xl text-lg text-slate-300"
            >
              World-class courses taught by expert instructors. Start learning
              today and unlock your potential.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href="/courses"
                className="group inline-flex items-center justify-center rounded-lg bg-[#00d4ff] px-6 py-3 text-base font-semibold text-[#0a0f1e] shadow-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,212,255,0.6)]"
              >
                Browse Courses
              </Link>
              <Link
                href="/sign-up"
                className="group inline-flex items-center justify-center rounded-lg glass px-6 py-3 text-base font-semibold text-white transition-all hover:scale-105 hover:neon-glow-violet"
              >
                Sign Up Free
              </Link>
            </motion.div>
          </div>

          {/* Right: Stats Cards */}
          <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6" staggerDelay={0.15}>
            {stats.map((stat, index) => (
              <StaggerItem key={index}>
                <StatsCard
                  value={stat.value}
                  label={stat.label}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
