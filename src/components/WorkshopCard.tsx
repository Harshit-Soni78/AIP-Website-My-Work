"use client"; // Add this if using Accordion state, which is likely

import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
// No longer import data here, it will be passed as props

// Define the structure of a single batch object
interface WorkshopBatch {
  id: string;
  title: string;
  collaboration: string;
  overview: { day: string; description: string }[];
  projects: { name: string }[];
}

// Define the props for the WorkshopCard component
interface WorkshopCardProps {
  batch: WorkshopBatch;
}

// Animation variants for staggering children
// const containerVariants = { // Removed unused variable
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.3, // Stagger the animation of each batch card
//     },
//   },
// };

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

// Accept the 'batch' object as a prop
export default function WorkshopCard({ batch }: WorkshopCardProps) {
  return (
    // Use motion.div for the individual card, similar to SolutionCard
    <motion.section
      key={batch.id} // Use key here since it's the top-level element for a batch
      id={batch.id} // Keep id if needed for linking
      className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col" // Style from CourseCategoryCard
      variants={itemVariants}
      // whileHover={{ scale: 1.03 }} // Animation from CourseCategoryCard
      // Removed explicit transition prop, relying on transition-all from className
    >
      {/* Card content - ensure it's above the glow */}
      {/* Added flex-grow to push accordion down if content is short */}
      <div className="relative z-10 flex flex-col flex-grow"> {/* Padding is now on the parent motion.section */}
        <h3 className="text-xl md:text-2xl font-bold text-center mb-3 text-foreground">
          {batch.title}
        </h3>
        <p className="text-muted-foreground mb-6 text-center text-sm md:text-base">
          {batch.collaboration}
        </p>

        {/* Accordion takes remaining space */}
        <Accordion type="single" collapsible className="w-full space-y-3 mt-auto">
          {/* Day-by-Day Overview Accordion Item */}
          <AccordionItem
            value={`overview-${batch.id}`} // Make value unique using batch.id
            className="bg-card/70 border border-border/60 rounded-lg px-4 transition-colors hover:border-primary/60"
          >
            <AccordionTrigger className="text-primary hover:text-foreground hover:no-underline font-semibold text-left text-sm py-3">
              Day-by-Day Overview
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pt-2 space-y-1.5 text-sm">
              {batch.overview.map((dayInfo) => (
                <p key={dayInfo.day}>
                  <strong className="text-foreground/90 font-medium">{dayInfo.day}:</strong> {dayInfo.description}
                </p>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* Project Details Accordion Item */}
          <AccordionItem
            value={`projects-${batch.id}`} // Make value unique using batch.id
            className="bg-card/70 border border-border/60 rounded-lg px-4 transition-colors hover:border-primary/60"
          >
            <AccordionTrigger className="text-primary hover:text-foreground hover:no-underline font-semibold text-left text-sm py-3">
              Project Details
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pt-2 text-sm">
              <ul className="list-disc pl-5 space-y-1">
                {batch.projects.map((project) => (
                  <li key={project.name}>
                    <strong className="text-foreground/90 font-medium">{project.name}</strong>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </motion.section>
  );
}
