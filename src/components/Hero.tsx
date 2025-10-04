"use client"; // Required for Framer Motion

import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div
      className="space-y-6 text-center md:text-left 
                 border border-border/20 rounded-lg p-6 bg-card/60 
                 shadow-sm hover:shadow-xl hover:-translate-y-1 
                 transition-all duration-300 flex flex-col" // Standard card classes, kept space-y-6 and text alignments
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // whileHover={{ scale: 1.00 }}
    >
      <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
        Empowering AI & ML Solutions
      </h1>
      <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0 flex-grow"> 
        {/* Added flex-grow to allow button to be pushed down if description is short, matching card behavior */}
        Bringing cutting-edge machine learning models to organizations in need. <br/>
        <em>(This is Just a Demo website replica that showcase my work at AIPlaneTech.)</em>
      </p>
      {/* Use Button component with asChild prop for Link */}
      <div className="text-left">
      <Button
        asChild
        size="lg"
        className="px-8 py-6 text-lg shadow-lg hover:shadow-primary/30 group 
                   transition-all duration-300" // Rely on default variant for bg/text color, simplified hover shadow
      >
        <Link href="/solutions" className="flex items-center">
          Explore Solutions
          <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </Button>
      </div>
    </motion.div>
  );
}
