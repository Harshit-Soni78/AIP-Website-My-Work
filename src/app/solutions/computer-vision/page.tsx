"use client"; // Make this a Client Component

import { Button } from "@/components/ui/button";
import { Camera, ScanSearch, Video, Eye } from "lucide-react"; // Import relevant icons for Computer Vision
import { motion } from "framer-motion"; // Import motion
import Link from "next/link";

export default function ComputerVision() {
  return (
    <section className="py-20 md:py-28 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-6">
            <Camera className="h-12 w-12 text-primary" /> {/* Changed Icon */}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Computer Vision
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Empower your systems to &apos;see&apos; and interpret the visual world. Our Computer Vision solutions extract meaningful information from images and videos to automate tasks and unlock new insights.
          </p>
        </div>

        {/* Key Features/Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Wrap each card in motion.div */}
          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Eye className="h-10 w-10 text-primary mx-auto mb-4" /> {/* Changed Icon */}
            <h3 className="text-xl font-semibold mb-2">Image Recognition</h3>
            <p className="text-muted-foreground text-sm">
              Automatically classify and tag images based on their content for better organization and searchability.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }} // Stagger animation slightly
          >
            <ScanSearch className="h-10 w-10 text-primary mx-auto mb-4" /> {/* Changed Icon */}
            <h3 className="text-xl font-semibold mb-2">Object Detection</h3>
            <p className="text-muted-foreground text-sm">
              Identify and locate specific objects within images or video streams for applications like surveillance or inventory management.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }} // Stagger animation slightly
          >
            <Video className="h-10 w-10 text-primary mx-auto mb-4" /> {/* Changed Icon */}
            <h3 className="text-xl font-semibold mb-2">Video Analysis</h3>
            <p className="text-muted-foreground text-sm">
              Analyze video feeds in real-time or post-processing to detect events, track objects, or understand activities.
            </p>
          </motion.div>
        </div>

        {/* How It Works / Deeper Dive */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Approach to Vision AI</h2>
          <p className="text-muted-foreground mb-4">
            AIPlaneTech utilizes deep learning models, including Convolutional Neural Networks (CNNs) and transformers, to build robust Computer Vision systems. We handle everything from data annotation and augmentation to model training and deployment, ensuring solutions are optimized for accuracy and performance on your specific visual data.
          </p>
          <p className="text-muted-foreground">
            Applications range from quality control in manufacturing and medical image analysis to autonomous navigation and enhanced security systems. We tailor the solution to your unique visual challenges.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4 text-foreground">Ready to Give Your Systems Sight?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Discover how Computer Vision can automate processes and create new value for your business.
          </p>

          <Button
            asChild
            size="lg"
            className="px-8 py-6 text-lg shadow-lg hover:shadow-primary/30" // Keep custom padding if needed
          >
            <Link
              href="/contact"
              className="flex items-center"
            >
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}