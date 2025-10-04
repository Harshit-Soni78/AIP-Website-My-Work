"use client"; // Make this a Client Component

import { Button } from "@/components/ui/button";
import { LineChart, TrendingUp, Target, BrainCircuit } from "lucide-react"; // Import relevant icons
import { motion } from "framer-motion"; // Import motion
import Link from "next/link";

export default function PredictiveAnalytics() {
  return (
    <section className="py-20 md:py-28 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-6">
            <LineChart className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Predictive Analytics
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Unlock future insights from your historical data. Our Predictive
            Analytics solutions empower you to anticipate trends, forecast
            outcomes, and make proactive, data-driven decisions.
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
            <TrendingUp className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Forecast Trends</h3>
            <p className="text-muted-foreground text-sm">
              Identify patterns and predict future market shifts or customer
              behavior.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }} // Stagger animation slightly
          >
            <Target className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Optimize Resources</h3>
            <p className="text-muted-foreground text-sm">
              Anticipate demand and allocate resources more effectively to reduce waste.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }} // Stagger animation slightly
          >
            <BrainCircuit className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Data-Driven Decisions</h3>
            <p className="text-muted-foreground text-sm">
              Move beyond guesswork with actionable insights derived from robust models.
            </p>
          </motion.div>
        </div>

        {/* How It Works / Deeper Dive (Optional) */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">How We Help</h2>
          <p className="text-muted-foreground mb-4">
            At AIPlaneTech, we leverage state-of-the-art machine learning algorithms, including regression, time series analysis, and classification models, tailored to your specific industry and data. We work closely with you to understand your objectives, prepare your data, build and validate predictive models, and deploy them seamlessly into your workflows.
          </p>
          <p className="text-muted-foreground">
            Whether you need to predict customer churn, forecast sales, anticipate equipment failure, or optimize pricing strategies, our team has the expertise to deliver accurate and reliable predictive solutions.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4 text-foreground">Ready to Predict Your Future?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Let&apos;s discuss how Predictive Analytics can give your organization a competitive edge.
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