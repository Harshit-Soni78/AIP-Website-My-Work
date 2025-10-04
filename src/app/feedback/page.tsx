"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  FeedbackForm,
  feedbackFormSchema,
  type FeedbackFormValues,
} from "@/components/FeedbackForm"; // Import the new component and its types/schema
import { toast } from "sonner"; // Import toast directly from sonner
import { Toaster } from "@/components/ui/toaster"; // To display toasts
import { motion } from "framer-motion"; // Import motion

// Default values for the form
const defaultValues: Partial<FeedbackFormValues> = {
  name: "",
  email: "",
  message: "",
};

export default function FeedbackPage() {
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: FeedbackFormValues) {
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Something went wrong");
      }

      // Use sonner&apos;s API for success toast
      toast.success("Feedback Submitted!", {
        description: "Thank you for your feedback. We appreciate your input."
      });
      form.reset(); // Reset form after successful submission
    } catch (error) {
      console.error("Failed to submit feedback:", error);
      // Use sonner&apos;s API for error toast
      toast.error("Submission Failed", {
        description: error instanceof Error ? error.message : "Could not submit feedback. Please try again.",
        // For sonner, the "destructive" style is handled by using toast.error()
      });
    }
  }

  return (
    <>
      <section className="py-12 md:py-20 bg-background text-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              We Value Your Feedback
            </h1>
            <p className="text-muted-foreground">
              Help us improve by sharing your thoughts, suggestions, or any issues you&apos;ve encountered. <br/>
              <em>This feedback will be sent to Harshit Soni via Mail.</em>
            </p>
          </div>

          <motion.div
            className="max-w-xl mx-auto border border-border/20 rounded-lg p-6 bg-card/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }} // Optional delay if other elements animate in
            // whileHover={{ scale: 1.03 }}
          >
            <FeedbackForm form={form} onSubmit={onSubmit} />
          </motion.div>
        </div>
      </section>
      <Toaster />
    </>
  );
}