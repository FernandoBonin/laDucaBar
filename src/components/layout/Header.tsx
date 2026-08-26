'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Menu as MenuIcon, Search as SearchIcon } from 'lucide-react';
import { SearchDrawer } from '@/src/components/modals/SearchDrawer';
import { MusicDrawer } from '@/src/components/modals/MusicDrawer';
import { LocationDrawer } from '@/src/components/modals/LocationDrawer';

interface HeaderProps {
  showBackButton?: boolean;
  backHref?: string;
  activeNav?: 'menu' | 'music' | 'location';
}

export function Header({ showBackButton = false, backHref = '/', activeNav = 'menu' }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [musicOpen, setMusicOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  return (
    <>
      {/* Mobile TopAppBar */}
      <header className="bg-[#141313] top-0 sticky z-50 border-b border-[#444748] flex justify-between items-center px-5 h-16 w-full md:hidden">
        {showBackButton ? (
          <Link
            href={backHref}
            className="flex items-center text-[#e5e2e1] hover:opacity-80 transition-opacity p-1"
            aria-label="Voltar para a página inicial"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
        ) : (
          <button
            onClick={() => setLocationOpen(true)}
            className="text-[#c4c7c7] hover:opacity-80 transition-opacity p-1"
            aria-label="Informações do bar"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        )}

        <Link href="/" className="flex items-center">
          <h1 className="font-['Bricolage_Grotesque',sans-serif] text-2xl font-extrabold tracking-tighter text-[#e5e2e1] uppercase">
            LA DUCA BAR
          </h1>
        </Link>

        {showBackButton ? (
          <button
            onClick={() => setSearchOpen(true)}
            className="text-[#c4c7c7] hover:opacity-80 transition-opacity p-1"
            aria-label="Buscar no cardápio"
          >
            <SearchIcon className="w-6 h-6" />
          </button>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="text-[#c4c7c7] hover:opacity-80 transition-opacity p-1"
            aria-label="Buscar no cardápio"
          >
            <SearchIcon className="w-6 h-6" />
          </button>
        )}
      </header>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex justify-between items-center px-6 lg:px-8 py-6 border-b border-[#444748] bg-[#141313] sticky top-0 z-50 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center">
          <h1 className="font-['Bricolage_Grotesque',sans-serif] text-3xl font-extrabold tracking-tighter text-[#e5e2e1] uppercase">
            LA DUCA BAR
          </h1>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm tracking-wider uppercase font-semibold transition-opacity hover:opacity-80 ${
              activeNav === 'menu' ? 'text-[#c9c6c5] font-bold border-b-2 border-[#c9c6c5] pb-1' : 'text-[#c4c7c7]'
            }`}
          >
            Menu
          </Link>
          <button
            onClick={() => setMusicOpen(true)}
            className="text-sm tracking-wider uppercase font-semibold text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors"
          >
            Music
          </button>
          <button
            onClick={() => setLocationOpen(true)}
            className="text-sm tracking-wider uppercase font-semibold text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors"
          >
            Location
          </button>
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#201f1f] border border-[#444748] text-xs text-[#c4c7c7] hover:border-[#8e9192] transition-colors ml-2"
          >
            <SearchIcon className="w-4 h-4 text-[#8e9192]" />
            <span>Buscar no cardápio</span>
          </button>
        </div>
      </nav>

      {/* Drawers */}
      <SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MusicDrawer open={musicOpen} onClose={() => setMusicOpen(false)} />
      <LocationDrawer open={locationOpen} onClose={() => setLocationOpen(false)} />
    </>
  );
}
