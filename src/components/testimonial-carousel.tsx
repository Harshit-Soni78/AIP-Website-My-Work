"use client"
import Image from "next/image"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react" // Corrected import
import { Button } from "@/components/ui/button"
import testimonialsData from "@/data/testimonials.json" // Import data from JSON
import { Testimonial } from "@/types/testimonial" // Import the type

const testimonials: Testimonial[] = testimonialsData; // Assign imported data to a typed variable

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Testimonial Card */}
      <div className="border border-border/20 bg-card/60 backdrop-blur-lg rounded-xl p-8 shadow-lg relative overflow-hidden">
        {/* Quote icon */}
        <div className="absolute top-6 right-6 text-primary/20">
          <Quote size={80} />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <p className="text-lg text-foreground mb-6 italic">{testimonials[currentIndex].content}</p>

          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border-2 border-primary">
              <Image
                src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                alt={testimonials[currentIndex].name}
                className="w-full h-full object-cover"
                width={20}
                height={20}
              />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{testimonials[currentIndex].name}</h4>
              <p className="text-sm text-muted-foreground">{testimonials[currentIndex].position}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-8 space-x-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            prevTestimonial()
            setIsAutoPlaying(false)
          }}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {testimonials.map((_, index) => (
          <Button
            key={index}
            variant="ghost" // Use ghost variant for a button-like feel without strong styling
            size="sm" // Use a small size
            className={`w-2.5 h-2.5 rounded-full p-0 transition-colors ${
              index === currentIndex
                ? "bg-primary"
                : "bg-muted hover:bg-accent"
            }`}
            onClick={() => {
              setCurrentIndex(index)
              setIsAutoPlaying(false)
            }}
          />
        ))}

        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            nextTestimonial()
            setIsAutoPlaying(false)
          }}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
