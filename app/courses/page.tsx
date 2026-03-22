"use client";

import CoursesGrid from "@/components/CoursesGrid";
import coursesData from "@/data/courses.json";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/ParticleField"), {
  ssr: false,
});

export default function CoursesPage() {
  return (
    <>
      <ParticleField />
      <main className="min-h-screen">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              All Courses
            </h1>
            <p className="mt-2 text-slate-400">
              10 courses — new content added every month
            </p>
          </div>
          <CoursesGrid courses={coursesData} />
        </section>
      </main>
    </>
  );
}
