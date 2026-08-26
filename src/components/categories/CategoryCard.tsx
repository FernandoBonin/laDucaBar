import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/src/types';

interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className = '' }: CategoryCardProps) {
  return (
    <Link
      href={`/categoria/${category.slug}`}
      className={`group relative block w-full aspect-[4/3] md:aspect-square overflow-hidden rounded-xl border border-[#444748] hover:border-[#8e9192] transition-colors ${className}`}
    >
      {/* Background Image with smooth hover scale */}
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <Image
          src={category.image}
          alt={category.alt || category.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={category.slug === 'entradas' || category.slug === 'hamburgueres'}
        />
      </div>

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

      {/* Category Info & Arrow Button */}
      <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full flex justify-between items-end">
        <div className="flex flex-col">
          <h4 className="font-['Bricolage_Grotesque',sans-serif] text-xl md:text-2xl font-bold text-[#e5e2e1] uppercase tracking-wider drop-shadow-sm">
            {category.name}
          </h4>
          {category.description && (
            <p className="text-xs text-[#c4c7c7] line-clamp-1 mt-0.5 max-w-[80%] font-['Inter',sans-serif] opacity-90 hidden sm:block">
              {category.description}
            </p>
          )}
        </div>

        <div className="w-10 h-10 rounded-full bg-[#201f1f]/70 backdrop-blur-sm border border-[#444748]/50 flex items-center justify-center text-[#e5e2e1] group-hover:bg-[#c9c6c5] group-hover:text-[#313030] transition-colors flex-shrink-0 ml-2">
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
