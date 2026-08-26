'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { Category } from '@/src/types';

interface CategoryNavigationProps {
  categories: Category[];
  activeSlug: string;
}

export function CategoryNavigation({ categories, activeSlug }: CategoryNavigationProps) {
  const scrollRef = useRef<HTMLUListElement>(null);
  const activeItemRef = useRef<HTMLLIElement>(null);

  // Auto-scroll horizontal bar to active category on mobile
  useEffect(() => {
    if (activeItemRef.current && scrollRef.current) {
      const navContainer = scrollRef.current;
      const activeItem = activeItemRef.current;
      const leftOffset = activeItem.offsetLeft - navContainer.offsetLeft - 24;
      navContainer.scrollTo({
        left: Math.max(0, leftOffset),
        behavior: 'smooth',
      });
    }
  }, [activeSlug]);

  return (
    <nav className="sticky top-16 z-40 bg-[#141313]/95 backdrop-blur-md border-b border-[#444748] py-2.5 px-5 md:px-8 w-full overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto">
        <ul
          ref={scrollRef}
          className="flex gap-4 md:gap-6 whitespace-nowrap items-center overflow-x-auto no-scrollbar py-1"
        >
          {categories.map((category) => {
            const isActive = category.slug === activeSlug;
            return (
              <li
                key={category.id}
                ref={isActive ? activeItemRef : null}
                className="flex-shrink-0"
              >
                <Link
                  href={`/categoria/${category.slug}`}
                  className={`font-['Bricolage_Grotesque',sans-serif] text-sm tracking-wider uppercase px-2.5 py-1.5 transition-all inline-block rounded-md ${
                    isActive
                      ? 'text-[#e5e2e1] font-bold border-b-2 border-[#c9c6c5] bg-[#201f1f]/50'
                      : 'text-[#c4c7c7] hover:text-[#e5e2e1] hover:bg-[#201f1f]/30'
                  }`}
                >
                  {category.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
