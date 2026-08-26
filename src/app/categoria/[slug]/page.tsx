import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Header } from '@/src/components/layout/Header';
import { Footer } from '@/src/components/layout/Footer';
import { BottomNav } from '@/src/components/layout/BottomNav';
import { CategoryNavigation } from '@/src/components/categories/CategoryNavigation';
import { ProductGrid } from '@/src/components/products/ProductGrid';
import { categories, getCategoryBySlug } from '@/src/data/categories';
import { getProductsByCategory } from '@/src/data/products';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Categoria Não Encontrada — La Duca Bar',
    };
  }

  return {
    title: `${category.name} — La Duca Bar`,
    description: category.description || `Cardápio de ${category.name} no La Duca Bar.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.id);

  return (
    <>
      {/* Top Header with Back button */}
      <Header showBackButton={true} backHref="/" activeNav="menu" />

      <main className="flex-grow flex flex-col w-full max-w-[1200px] mx-auto pb-28 md:pb-16">
        {/* Category Header */}
        <section className="px-5 md:px-6 pt-6 md:pt-10 pb-4 flex flex-col gap-2">
          <h2 className="font-['Bricolage_Grotesque',sans-serif] text-3xl md:text-5xl font-extrabold tracking-tighter text-[#e5e2e1] uppercase">
            {category.name}
          </h2>
          {category.description && (
            <p className="font-['Inter',sans-serif] text-base md:text-lg text-[#c4c7c7] leading-relaxed">
              {category.description}
            </p>
          )}
        </section>

        {/* Sticky Category Navigation */}
        <CategoryNavigation categories={categories} activeSlug={category.slug} />

        {/* Product List */}
        <section className="px-5 md:px-6 py-6 md:py-8">
          <ProductGrid products={categoryProducts} />
        </section>
      </main>

      <Footer />
      <BottomNav activeTab="menu" />
    </>
  );
}
