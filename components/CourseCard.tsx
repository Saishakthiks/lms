"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Course } from "@/types/course";
import { motion } from "framer-motion";

interface CourseCardProps {
  course: Course;
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <svg
          key={`full-${i}`}
          className="h-4 w-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <svg
          key={`empty-${i}`}
          className="h-4 w-4 text-slate-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1.5 text-sm font-medium text-slate-400">
        {rating}
      </span>
    </div>
  );
}

export default function CourseCard({ course }: CourseCardProps) {
  const router = useRouter();
  const { addItem, isInCart } = useCart();
  const inCart = isInCart(course.id);

  const formatStudents = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(course);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(course);
    router.push("/cart");
  };

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl glass shadow-lg hover:shadow-[0_20px_50px_rgba(0,212,255,0.3)]"
      style={{ perspective: "1000px" }}
    >
      <Link href={`/courses/${course.id}`} className="block flex-1">
        <div className="relative aspect-video overflow-hidden bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {course.discountPercent > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-[#00d4ff] px-2.5 py-1 text-xs font-bold text-[#0a0f1e] neon-glow-blue">
              {course.discountPercent}% OFF
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="line-clamp-2 font-semibold text-white transition-colors group-hover:text-[#00d4ff]">
            {course.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{course.instructor}</p>
          <div className="mt-3 flex items-center gap-4">
            <StarRating rating={course.rating} />
            <span className="text-sm text-slate-400">
              {formatStudents(course.students)} students
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xl font-bold text-white">
              {course.price === 0 ? (
                "Free"
              ) : (
                <>${course.price.toFixed(2)}</>
              )}
            </span>
            {course.originalPrice > 0 && course.price < course.originalPrice && (
              <span className="text-sm text-slate-500 line-through">
                ${course.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </Link>
      <div className="flex gap-2 p-5 pt-0">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddToCart}
          disabled={inCart}
          className="flex-1 rounded-lg bg-[#00d4ff] py-2.5 text-sm font-semibold text-[#0a0f1e] transition-all hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {inCart ? "In Cart" : "Add to Cart"}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBuyNow}
          className="flex-1 rounded-lg border-2 border-[#7c3aed] py-2.5 text-sm font-semibold text-[#7c3aed] transition-all hover:bg-[#7c3aed] hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.6)]"
        >
          Buy Now
        </motion.button>
      </div>
    </motion.article>
  );
}
