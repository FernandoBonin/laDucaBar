import React from 'react';
import { Category } from '@/src/types';
import { CategoryCard } from './CategoryCard';

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {categories.map((category) => {
        let spanClass = '';
        if (category.slug === 'porcoes') {
          spanClass = 'lg:col-span-1 md:col-span-2';
        } else if (category.slug === 'caipirinhas') {
          spanClass = 'md:col-span-2 lg:col-span-2';
        }
        return (
          <CategoryCard
            key={category.id}
            category={category}
            className={spanClass}
          />
        );
      })}
    </div>
  );
}
