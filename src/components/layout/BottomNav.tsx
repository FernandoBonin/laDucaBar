'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { UtensilsCrossed, Music, MapPin } from 'lucide-react';
import { MusicDrawer } from '@/src/components/modals/MusicDrawer';
import { LocationDrawer } from '@/src/components/modals/LocationDrawer';

interface BottomNavProps {
  activeTab?: 'menu' | 'music' | 'location';
}

export function BottomNav({ activeTab = 'menu' }: BottomNavProps) {
  const [musicOpen, setMusicOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  return (
    <>
      <nav className="md:hidden bg-[#201f1f] fixed bottom-0 left-0 right-0 w-full z-50 border-t border-[#444748] shadow-2xl flex justify-around items-center h-16">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center w-full h-full transition-all ${
            activeTab === 'menu'
              ? 'text-[#c9c6c5] font-bold'
              : 'text-[#c4c7c7] hover:bg-[#353434]'
          }`}
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span className="text-[12px] font-medium mt-1">Menu</span>
        </Link>

        <button
          onClick={() => setMusicOpen(true)}
          className={`flex flex-col items-center justify-center w-full h-full transition-all ${
            activeTab === 'music'
              ? 'text-[#c9c6c5] font-bold'
              : 'text-[#c4c7c7] hover:bg-[#353434]'
          }`}
        >
          <Music className="w-5 h-5" />
          <span className="text-[12px] font-medium mt-1">Music</span>
        </button>

        <button
          onClick={() => setLocationOpen(true)}
          className={`flex flex-col items-center justify-center w-full h-full transition-all ${
            activeTab === 'location'
              ? 'text-[#c9c6c5] font-bold'
              : 'text-[#c4c7c7] hover:bg-[#353434]'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span className="text-[12px] font-medium mt-1">Location</span>
        </button>
      </nav>

      <MusicDrawer open={musicOpen} onClose={() => setMusicOpen(false)} />
      <LocationDrawer open={locationOpen} onClose={() => setLocationOpen(false)} />
    </>
  );
}
