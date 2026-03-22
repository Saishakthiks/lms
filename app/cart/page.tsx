"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import StaggerContainer, { StaggerItem } from "@/components/StaggerContainer";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/ParticleField"), {
  ssr: false,
});

export default function CartPage() {
  const { user } = useAuth();
  const { items, removeItem, clearCart } = useCart();
  const total = items.reduce((sum, c) => sum + c.price, 0);

  if (items.length === 0) {
    return (
      <>
        <ParticleField />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl glass p-12 text-center shadow-lg"
          >
            <h2 className="text-2xl font-bold text-white">Your cart is empty</h2>
            <p className="mt-2 text-slate-400">
              Add courses from our catalog to get started.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/courses"
                className="mt-6 inline-block rounded-lg bg-[#00d4ff] px-6 py-3 font-semibold text-[#0a0f1e] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)]"
              >
                Browse Courses
              </Link>
            </motion.div>
          </motion.div>
        </main>
      </>
    );
  }

  return (
    <>
      <ParticleField />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold tracking-tight text-white"
        >
          Shopping Cart
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-slate-400"
        >
          {items.length} {items.length === 1 ? "course" : "courses"} in your cart
        </motion.p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StaggerContainer className="space-y-6" staggerDelay={0.1}>
              {items.map((course) => (
                <StaggerItem key={course.id}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex gap-4 rounded-2xl glass p-4 shadow-lg"
                  >
                    <div className="h-24 w-40 flex-shrink-0 overflow-hidden rounded-lg bg-slate-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-white">
                          {course.title}
                        </h3>
                        <p className="text-sm text-slate-400">{course.instructor}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">
                          {course.price === 0
                            ? "Free"
                            : `$${course.price.toFixed(2)}`}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeItem(course.id)}
                          className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
                        >
                          Remove
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="sticky top-24 rounded-2xl glass p-6 shadow-lg"
            >
              <h3 className="text-lg font-semibold text-white">
                Order Summary
              </h3>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex justify-between text-lg font-bold text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              {user ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    alert("Thank you for your purchase! (Demo - no payment processed)");
                    clearCart();
                  }}
                  className="mt-6 w-full rounded-lg bg-[#00d4ff] py-3 font-semibold text-[#0a0f1e] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)]"
                >
                  Buy Now
                </motion.button>
              ) : (
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-slate-400">
                    Sign in to complete your purchase.
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/sign-in?redirect=/cart"
                      className="block w-full rounded-lg bg-[#00d4ff] py-3 text-center font-semibold text-[#0a0f1e] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)]"
                    >
                      Sign In to Buy
                    </Link>
                  </motion.div>
                </div>
              )}
              <Link
                href="/courses"
                className="mt-4 block text-center text-sm font-medium text-[#00d4ff] hover:text-[#00d4ff]/80 transition-colors"
              >
                Continue shopping
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}
