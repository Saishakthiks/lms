"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import AIChat from "./AIChat";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { items } = useCart();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass-dark border-b border-white/10">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-white transition-colors hover:text-[#00d4ff]"
          >
            ZenCourses
          </Link>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsChatOpen(true)}
              className="rounded-lg bg-[#7c3aed] px-3 py-2 text-sm font-medium text-white transition-all hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] sm:px-4"
            >
              AI Assistant
            </motion.button>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/cart"
              className="relative rounded-lg p-2 text-slate-300 transition-all hover:bg-white/10 hover:text-white"
              aria-label="Shopping cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {items.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#00d4ff] text-xs font-bold text-[#0a0f1e] neon-glow-blue"
                >
                  {items.length}
                </motion.span>
              )}
            </Link>
            <Link
              href="/"
              className={`hidden rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-white/10 sm:inline-block relative ${
                isActive("/") ? "text-[#00d4ff]" : "text-slate-300 hover:text-white"
              }`}
            >
              Home
              {isActive("/") && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] neon-glow-blue"
                />
              )}
            </Link>
            <Link
              href="/courses"
              className={`hidden rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-white/10 sm:inline-block relative ${
                isActive("/courses") ? "text-[#00d4ff]" : "text-slate-300 hover:text-white"
              }`}
            >
              Courses
              {isActive("/courses") && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00d4ff] neon-glow-blue"
                />
              )}
            </Link>
            {user ? (
              <>
                <span className="hidden text-sm text-slate-300 sm:inline">
                  Hi, {user.name}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={signOut}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
                >
                  Sign Out
                </motion.button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
                >
                  Sign In
                </Link>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/sign-up"
                    className="inline-block rounded-lg bg-[#00d4ff] px-4 py-2 text-sm font-medium text-[#0a0f1e] transition-all hover:shadow-[0_0_20px_rgba(0,212,255,0.6)]"
                  >
                    Sign Up
                  </Link>
                </motion.div>
              </>
            )}
          </div>
        </nav>
      </header>
      <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  );
}
