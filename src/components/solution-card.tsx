"use client";

import { type ReactNode } from "react"; // Removed useState
import { motion } from "framer-motion";
import Link from "next/link";

interface SolutionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  link: string;
}

export default function SolutionCard({
  title,
  description,
  icon,
  link,
}: SolutionCardProps) {
  return (
    <motion.div
      className="relative 
                 border border-border/20 rounded-lg p-6 bg-card/60 
                 shadow-sm hover:shadow-xl hover:-translate-y-1 
                 transition-all duration-300 flex flex-col" // Styles from CourseCategoryCard
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      // whileHover={{ scale: 1.03 }} // Animation from CourseCategoryCard
    >
      {/* Card content */}
      <div className="relative z-10 h-full flex flex-col"> {/* Removed p-8, padding is now on parent */}
        <div
          className={`
          w-16 h-16 rounded-lg flex items-center justify-center mb-6
          bg-accent text-primary transition-all duration-300`} 
          // Removed isHovered dependent style change for icon background
        >
          {icon}
        </div>
        {/* Ensure text color is appropriate for the card background */}
        <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground mb-6 flex-grow">{description}</p> {/* Added flex-grow */}
        
        {/* Simplified "Learn more" link container, arrow animates on link hover */}
        <div className="mt-auto">
          <Link
            className="text-primary hover:text-foreground transition-colors flex items-center text-sm font-medium group" // Added group for arrow hover
            href={link}
            prefetch={false}
          >
            Learn more
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" // Arrow animates on link group-hover
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
