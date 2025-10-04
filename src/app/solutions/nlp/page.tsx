"use client"; // Make this a Client Component

import { Button } from "@/components/ui/button";
// Import relevant icons for NLP: Languages, Bot, MessageSquareText
import { Languages, Bot, MessageSquareText, FileText } from "lucide-react";
import { motion } from "framer-motion"; // Import motion
import Link from "next/link";

export default function NLP() {
  return (
    <section className="py-20 md:py-28 bg-background text-foreground">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 p-4 rounded-full mb-6">
            <Languages className="h-12 w-12 text-primary" /> {/* NLP Icon */}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Natural Language Processing
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Bridge the gap between human language and computer understanding. Our NLP solutions enable machines to process, analyze, and generate text and speech data effectively.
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
            <MessageSquareText className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Text Analysis</h3>
            <p className="text-muted-foreground text-sm">
              Extract insights from text data, including sentiment analysis, topic modeling, and entity recognition.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }} // Stagger animation slightly
          >
            <Bot className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Chatbots & Virtual Assistants</h3>
            <p className="text-muted-foreground text-sm">
              Develop intelligent conversational agents for customer support, task automation, and user engagement.
            </p>
          </motion.div>

          <motion.div
            className="border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col text-center"
            // whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }} // Stagger animation slightly
          >
            <FileText className="h-10 w-10 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Information Extraction</h3>
            <p className="text-muted-foreground text-sm">
              Automatically pull structured data from unstructured text documents, reports, and articles.
            </p>
          </motion.div>
        </div>

        {/* How It Works / Deeper Dive */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">Unlocking Language with AI</h2>
          <p className="text-muted-foreground mb-4">
            AIPlaneTech employs advanced NLP techniques, including transformer models (like BERT and GPT), sequence-to-sequence models, and traditional machine learning approaches. We focus on understanding the nuances of language to build solutions for text classification, summarization, translation, question answering, and more.
          </p>
          <p className="text-muted-foreground">
            From analyzing customer feedback to automating document processing, we help you harness the power of language data to drive efficiency and gain deeper understanding.
          </p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-4 text-foreground">Ready to Understand Your Text Data?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Explore how Natural Language Processing can transform your interaction with text and speech.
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