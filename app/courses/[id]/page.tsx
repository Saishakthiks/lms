"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import coursesData from "@/data/courses.json";
import type { Course } from "@/types/course";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/ParticleField"), {
  ssr: false,
});

const FloatingMascot = dynamic(() => import("@/components/3d/FloatingMascot"), {
  ssr: false,
});

export default function CourseDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { addItem, isInCart } = useCart();
  const buyNow = searchParams.get("buy") === "1";

  const course = (coursesData as Course[]).find((c) => c.id === params.id);

  if (!course) {
    return (
      <>
        <ParticleField />
        <main className="mx-auto max-w-7xl px-4 py-16">
          <h1 className="text-2xl font-bold text-white">Course not found</h1>
          <Link href="/courses" className="mt-4 text-[#00d4ff] hover:underline">
            Back to courses
          </Link>
        </main>
      </>
    );
  }

  const inCart = isInCart(course.id);

  const handleAddToCart = () => {
    addItem(course);
    if (buyNow) {
      window.location.href = "/cart";
    }
  };

  return (
    <>
      <ParticleField />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-video overflow-hidden rounded-2xl glass shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover"
              />
            </div>
            {/* 3D Mascot beside content */}
            <div className="mt-8 h-64 rounded-2xl glass overflow-hidden">
              <FloatingMascot />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-2 text-lg text-slate-400">{course.instructor}</p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-amber-400">★ {course.rating}</span>
              <span className="text-slate-400">
                {(course.students / 1000).toFixed(0)}K students
              </span>
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">
                {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
              </span>
              {course.originalPrice > 0 && course.price < course.originalPrice && (
                <span className="text-lg text-slate-500 line-through">
                  ${course.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <div className="mt-8 flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                disabled={inCart}
                className="flex-1 rounded-lg bg-[#00d4ff] py-3 font-semibold text-[#0a0f1e] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.6)] disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {inCart ? "In Cart" : "Add to Cart"}
              </motion.button>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                <Link
                  href="/cart"
                  className="block rounded-lg border-2 border-[#7c3aed] py-3 text-center font-semibold text-[#7c3aed] transition-all hover:bg-[#7c3aed] hover:text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]"
                >
                  Buy Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
