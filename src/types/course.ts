export interface CurriculumItem {
  id: string;
  title: string;
  description?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  image?: string; // Optional: path to an image for the course
  curriculum: CurriculumItem[];
}

export interface CourseCategory {
  id: string;
  title: string; // e.g., "For Beginners", "For Intermediate", "For Advanced"
  description?: string; // Optional: a brief description of the category
  fullCatalogLink: string;
  courses: Course[];
}

// Example of how you might structure your main data
// export type CoursesPageData = CourseCategory[];