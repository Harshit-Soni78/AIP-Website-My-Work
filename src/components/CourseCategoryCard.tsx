import React from "react";
import Link from "next/link";
import { motion, Variants, TargetAndTransition } from "framer-motion"; // Import TargetAndTransition
import { Button } from "@/components/ui/button";
import { CourseCategory } from "@/types/course";

interface CourseCategoryCardProps {
  category: CourseCategory;
  // Optional: Pass down variants from parent if needed for staggering
  variants?: Variants;
  whileHover?: TargetAndTransition | string; // More specific type for whileHover
}

const CourseCategoryCard: React.FC<CourseCategoryCardProps> = ({
  category,
  variants,
  whileHover,
}) => {
  return (
    <motion.div
      className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
      variants={variants} // Apply variants passed from parent
      whileHover={whileHover} // Apply whileHover passed from parent
    >
      <h2 className="text-xl font-semibold mb-2 text-foreground">
        {category.title}
      </h2>
      {category.description && (
        <p className="text-muted-foreground text-sm mb-4">
          {category.description}
        </p>
      )}
      <div className="mt-auto pt-4">
        {" "}
        {/* Pushes buttons to the bottom */}
        <Button asChild size="sm" className="w-full mb-2">
          <Link
            href={category.fullCatalogLink || "#"} // Use dynamic link, fallback to "#" if undefined
            className="flex items-center justify-center"
            target="_blank" // Good practice for external links
            rel="noopener noreferrer"
          >
            View Course Catalog
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="w-full">
          <Link
            href={`/our-courses/${category.id}`}
            className="flex items-center justify-center"
          >
            View Curriculum
          </Link>
        </Button>
      </div>
    </motion.div>
  );
};

export default CourseCategoryCard;