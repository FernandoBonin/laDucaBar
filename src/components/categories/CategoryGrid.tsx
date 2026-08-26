import React from "react";
import { Category } from "@/src/types";
import { CategoryCard } from "./CategoryCard";

interface CategoryGridProps {
  categories: Category[];
}

const layoutClasses = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-3 lg:row-span-1",
];

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        auto-rows-[220px]
        md:auto-rows-[240px]
        lg:auto-rows-[260px]
        gap-4
        md:gap-6
      "
    >
      {categories.map((category, index) => (
        <CategoryCard
          key={category.id}
          category={category}
          className={`
            h-full
            min-h-0
            ${layoutClasses[index % 4]}
          `}
        />
      ))}
    </div>
  );
}