import Navbar from "@/components/Navbar"; // Import Header
import Footer from "@/components/Footer"; // Import Footer
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// import { ThemeProvider } from "@/components/theme-provider";
import ClientThemeProvider from "@/components/ClientThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AIPlaneTech-Demo",
  description: "AIPlaneTech is a platform for AI and aviation enthusiasts to explore the latest advancements in AI technology and its applications in the aviation industry.(This is Just a Demo website replica that showcase my work at AIPlaneTech.)",
  icons: {
    icon: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "Next.js",
  applicationName: "AIPlaneTech-Demo",
  referrer: "no-referrer-when-downgrade",
  keywords: [
    "AI",
    "Aviation",
    "Technology",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Aerospace",
    "Innovation",
    "Research",
    "Development",
  ],
  authors: [
    {
      name: "AIPlaneTech-Demo",
      url: "https://harshitsoni.space",
    },
  ],
  publisher: "Harshit Soni",
  creator: "Harshit Soni",
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ClientThemeProvider>
      </body>
    </html>
  );
}
