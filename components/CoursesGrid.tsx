"use client";

import CourseCard from "./CourseCard";
import type { Course } from "@/types/course";
import StaggerContainer, { StaggerItem } from "./StaggerContainer";

interface CoursesGridProps {
  courses: Course[];
}

export default function CoursesGrid({ courses }: CoursesGridProps) {
  return (
    <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
      {courses.map((course) => (
        <StaggerItem key={course.id}>
          <CourseCard course={course} />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
