"use client"; // Required for Framer Motion components
import React from "react";
import { Course } from "@/types/course";
import { motion } from "framer-motion";

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <motion.div
      className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col mb-6" // Added mb-6 from original, and flex flex-col
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // whileHover={{ scale: 1.03 }} // Standardized hover scale
    >
      <h3 className="text-xl font-semibold mb-2 text-foreground/90">{course.title}</h3>
      <p className="text-muted-foreground mb-4">{course.description}</p>
      {course.image && <img src={course.image} alt={course.title} className="max-w-full h-auto mb-4 rounded-md" />}

      <h4 className="text-lg font-medium mb-3 text-foreground">Curriculum:</h4>
      {course.curriculum.length > 0 ? (
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
          {course.curriculum.map((item) => (
            <li key={item.id}>
              <strong className="text-foreground/90">{item.title}</strong>
              {item.description && <p className="text-sm mt-1">{item.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Curriculum details coming soon.</p>
      )}
    </motion.div>
  );
};

export default CourseCard;