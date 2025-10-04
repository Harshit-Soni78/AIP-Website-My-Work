"use client"; // Add this directive

import { Button } from "@/components/ui/button";
import WorkshopCard from "@/components/WorkshopCard";
import workshopData from "@/data/workshop-data.json"; // Import the workshop data
import { motion } from "framer-motion"; // Import motion for container animation
import Link from "next/link";

// Animation variants (optional, could reuse from WorkshopCard or define here)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Adjust stagger timing if needed
    },
  },
};

export default function WorkshopSection() {
  return (
    <section id="workshop" className="py-20 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Workshops</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our hands-on workshops designed to equip participants with practical AI skills and knowledge. {/* Adjusted description */}
          </p>
        </div>
        {/* Grid layout similar to solutions page */}
        {/* Use motion.div for the grid container animation */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 items-start" // Add items-start
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }} // Trigger animation earlier if needed
        >
          {workshopData.batches.map((batch) => (
            // Pass each batch object as a prop to WorkshopCard
            <WorkshopCard key={batch.id} batch={batch} />
          ))}
        </motion.div>
      </div>

      {/* Wrap Link and Button in a div for centering and margin */}
      <div className="text-center mt-16">
        <Button
          asChild // Use asChild to allow Link to control navigation
          size="lg" // Use standard button sizes
          className="px-8 py-3 text-base" // Custom padding can still be applied if needed
        >
          <Link href="mailto:harshitsoni11664@gmail.com">Register for Workshop</Link>
        </Button>
      </div>
    </section>
  );
}
