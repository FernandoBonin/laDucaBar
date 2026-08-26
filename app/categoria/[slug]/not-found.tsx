import React from 'react';
import Link from 'next/link';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { Header } from '@/src/components/layout/Header';
import { Footer } from '@/src/components/layout/Footer';
import { BottomNav } from '@/src/components/layout/BottomNav';

export default function CategoryNotFound() {
  return (
    <>
      <Header showBackButton backHref="/" />
      <main className="flex-grow flex flex-col items-center justify-center text-center px-5 py-24 max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-full bg-[#201f1f] border border-[#444748] flex items-center justify-center mb-6 text-[#c9c6c5]">
          <UtensilsCrossed className="w-8 h-8" />
        </div>
        <h2 className="font-['Bricolage_Grotesque',sans-serif] text-2xl font-bold text-[#e5e2e1] uppercase tracking-tight mb-2">
          Categoria não encontrada
        </h2>
        <p className="text-sm text-[#c4c7c7] mb-8 font-['Inter',sans-serif]">
          A categoria que você tentou acessar não está disponível no nosso cardápio no momento.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#c9c6c5] text-[#141313] font-bold text-sm hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para o Cardápio</span>
        </Link>
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
