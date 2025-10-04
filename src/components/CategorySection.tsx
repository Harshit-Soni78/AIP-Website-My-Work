import React from "react";
import { CourseCategory } from "@/types/course";
import CourseCard from "./CourseCard";

interface CategorySectionProps {
  category: CourseCategory;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
  return (
    <section className="mb-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
        {category.title}
      </h2>
      {category.description && (
        <p className="text-muted-foreground mb-6">{category.description}</p>
      )}
      <div className="space-y-6">
        {category.courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
