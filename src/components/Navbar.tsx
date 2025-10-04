"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react"; // Assuming lucide-react for icons
import { Button } from "@/components/ui/button"; // Assuming shadcn button
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"; // Assuming shadcn sheet
import { ThemeToggle } from "./theme-toggle";
import Image from "next/image"; // Use Next Image for optimization

// Define your navigation links
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/workshops", label: "Workshops" },
  { href: "/solutions", label: "Solutions" },
  { href: "/our-courses", label: "Courses" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/feedback", label: "Feedback" },
  { href: "/contact", label: "Contact Us" },
  { href: "/about-us", label: "About Us" },
  // Add more links as needed
];

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b 
                 border-border/20  
                 bg-background/80 
                 backdrop-blur-lg
                 supports-[backdrop-filter]:bg-background/50 
                 shadow-2xl 
                 transition-colors duration-300
                 flex flex-col items-center
                 sm:flex-row sm:justify-between sm:px-6"
    >
      <div className="container flex h-14 items-center justify-between">
        {/* Logo or Site Title */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
        {/* Use Next/Image */}
          <Image
            src="/logo.png"
            alt="AIPlaneTech Logo"
            width={28}
            height={28}
            className="h-7 w-7 rounded-full"
          />
          <span className="inline-block font-bold">AIPlaneTech-Demo</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-4 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center sm:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="ml-2">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="p-0"> {/* Added p-0 to allow SheetHeader to control padding */}
              <SheetHeader className="p-4 border-b"> {/* Added SheetHeader with padding and border */}
                <SheetTitle>
                  <Link href="/" className="flex items-center space-x-2">
                    <Image
                      src="/logo.png"
                      alt="AIPlaneTech Logo"
                      width={24} // Slightly smaller for mobile menu
                      height={24}
                      className="h-6 w-6 rounded-full"
                    />
                    <span className="font-bold">AIPlaneTech</span>
                  </Link>
                </SheetTitle>
                {/* You could also add a SheetDescription here if needed */}
              </SheetHeader>
              <nav className="flex flex-col space-y-2 p-4"> {/* Changed div to nav and adjusted spacing */}
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium transition-colors hover:text-primary p-2 rounded-md hover:bg-accent" // Adjusted styling for better touch targets
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
