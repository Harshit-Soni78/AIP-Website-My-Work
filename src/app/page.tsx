import AboutUs from "@/components/AboutUs";
import AnimatedHero from "@/components/animated-hero";
import ContactUs from "@/components/Contact-Us";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    // The main wrapper div, Navbar, and Footer are now handled by layout.tsx
    <>
      {/* Hero Section with Animation as Background */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background - Positioned to fill the section */}
        <div className="absolute inset-0 z-0">
          <AnimatedHero />
        </div>
        {/* Gradient Overlay - Optional, can enhance readability of text on animation */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/30 z-10"></div>

        {/* Hero Content - Centered on top with glass effect */}
        <div className="container mx-auto px-4 relative z-20">
          <div className="flex justify-center">
            <Hero />
          </div>
        </div>
      </section>

      {/* Contact Us Section - Now its own distinct section */}
      {/* The ContactUs component itself has responsive padding and glass styling */}
          <AboutUs/>
          <ContactUs/>

    </>
  );
}
