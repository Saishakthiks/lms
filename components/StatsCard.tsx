"use client";

import { motion } from "framer-motion";

interface StatsCardProps {
  value: string;
  label: string;
}

export default function StatsCard({ value, label }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3 }}
      className="group rounded-2xl glass p-6 transition-all hover:neon-glow-blue"
    >
      <p className="text-3xl font-bold text-white sm:text-4xl">{value}</p>
      <p className="mt-1 text-sm font-medium text-slate-400">{label}</p>
    </motion.div>
  );
}
