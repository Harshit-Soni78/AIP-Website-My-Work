import { notFound } from 'next/navigation';
import CategorySection from "@/components/CategorySection";
import { CourseCategory } from "@/types/course";
import coursesDataJson from "@/data/courses.json";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Type assertion for the imported JSON data
const coursesData: CourseCategory[] = coursesDataJson as CourseCategory[];

// Function to generate static paths for each category
export async function generateStaticParams() {
  return coursesData.map((category) => ({
    categoryId: category.id,
  }));
}

// interface CategoryPageProps {
//   params: {
//     categoryId: string;
//   };
// }

export default async function CategoryPage({ params }: any) {
  const { categoryId } = params;

  // Find the category that matches the categoryId from the URL
  const category = coursesData.find(cat => cat.id === categoryId);

  // If the category is not found, show a 404 page
  if (!category) {
    notFound();
  }

  // Render the CategorySection component with the found category data
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
        {category.title} Curriculum
      </h1>
      <CategorySection category={category} />

      <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button
          asChild
          size="lg"
          className="px-8 py-3 text-base shadow-lg hover:shadow-primary/30 w-full sm:w-auto"
        >
          <Link href={category.fullCatalogLink || "#"} // Use dynamic link from the category object
             className="flex items-center justify-center"
             target="_blank" // Good practice for external links
             rel="noopener noreferrer">
            View Full Course Catalog
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="px-8 py-3 text-base shadow-lg hover:shadow-accent/30 w-full sm:w-auto">
          <Link href="/contact" className="flex items-center justify-center">
            Join Now
          </Link>
        </Button>
      </div>
    </div>
  );
}