import Link from "next/link"; // Import Next.js Link
import { FaExclamationTriangle } from "react-icons/fa"; // Keep the icon
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-theme(spacing.14)-theme(spacing.32))] flex-col items-center justify-center p-6 text-center">
      {/* Adjust min-h to account for header (h-14) and footer (py-8 -> approx 8rem = 32 tailwind units) heights if you want it to fill remaining space */}
      {/* Or use min-h-screen if you want it to be full screen regardless of header/footer, potentially overlapping or causing scroll */}
      <FaExclamationTriangle className="mb-6 text-6xl text-yellow-400" />
      <h1 className="mb-4 text-4xl font-bold text-foreground">
        404 - Page Not Found
      </h1>
      <p className="mb-8 text-xl text-muted-foreground">
        Sorry, the page you are looking for does not exist.
      </p>

      {/* Use Button component with asChild prop for Link */}
      <Button
        asChild
        size="lg"
        className="bg-primary hover:bg-primary/90 transition-all duration-300 text-primary-foreground px-8 py-6 text-lg shadow-lg hover:shadow-primary/30 hover:shadow-xl group"
      >
        <Link href="/" className="flex items-center">
          Go Back Home
        </Link>
      </Button>
    </section>
  );
}
