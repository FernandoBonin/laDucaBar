import React from 'react';
import { Header } from '@/src/components/layout/Header';
import { Footer } from '@/src/components/layout/Footer';
import { BottomNav } from '@/src/components/layout/BottomNav';
import { CategoryGrid } from '@/src/components/categories/CategoryGrid';
import { categories } from '@/src/data/categories';

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="flex-grow w-full max-w-[1200px] mx-auto px-5 md:px-6 py-8 md:py-16 pb-28 md:pb-16">
        {/* Hero Section */}
        <section className="text-center mb-12 md:mb-16">
          <h2 className="font-['Bricolage_Grotesque',sans-serif] text-3xl md:text-5xl font-extrabold text-[#e5e2e1] mb-3 tracking-tight">
            Boa comida, bons drinks e música.
          </h2>
          <p className="font-['Inter',sans-serif] text-base md:text-lg text-[#c4c7c7] max-w-2xl mx-auto leading-relaxed">
            Explore nossa seleção de pratos e bebidas pensados para a melhor experiência no Tatuapé.
          </p>
        </section>

        {/* Categories Header */}
        <div className="flex items-center gap-4 mb-8">
          <h3 className="font-['Bricolage_Grotesque',sans-serif] text-xl md:text-2xl font-bold text-[#e5e2e1] uppercase tracking-wider whitespace-nowrap">
            Nosso Cardápio
          </h3>
          <div className="h-px bg-[#444748] flex-grow" />
        </div>

        {/* Bento Category Grid */}
        <CategoryGrid categories={categories} />
      </main>

      <Footer />
      <BottomNav activeTab="menu" />
    </>
  );
}
