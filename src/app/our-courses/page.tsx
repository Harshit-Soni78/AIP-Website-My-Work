"use client"; // Required for Framer Motion

import { CourseCategory } from "@/types/course";
import coursesDataJson from "@/data/courses.json";
import Link from "next/link";
import CourseCategoryCard from "@/components/CourseCategoryCard"; // Import the new component
import { Button } from "@/components/ui/button"; // Assuming you want to keep the catalog link
import { motion } from "framer-motion";

// Type assertion for the imported JSON data
const coursesData: CourseCategory[] = coursesDataJson as CourseCategory[];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Stagger the animation of each card
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function OurCoursesPage() {
  return (
    <motion.div 
      className="container mx-auto px-4 py-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants} // Apply container variants for overall page or section
    >
      <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-2 text-foreground">Our Courses in Artificial Intelligence & Machine Learning</motion.h1>
      <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-10">Explore our comprehensive range of courses designed for all skill levels, from beginner to advanced.</motion.p>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
        variants={containerVariants} // This will stagger its direct children (the category cards)
      >
        {coursesData.map((category) => (
          <CourseCategoryCard
            key={category.id} 
            category={category}
            variants={itemVariants} // Pass down item variants for animation
            // whileHover={{ scale: 1.03 }} // Pass down hover animation
          />
        ))}
      </motion.div>

      {/* Optional: Keep the main catalog link if desired */}
      <motion.div variants={itemVariants} className="text-center mt-12">
        <Button asChild size="lg" className="px-8 py-6 text-lg shadow-lg hover:shadow-primary/30">
          <Link href="/contact" className="flex items-center">
            Join Now
              </Link>
            </Button>
      </motion.div>  
    </motion.div>
  );
}
