'use client';

import React, { useState } from 'react';
import { venueInfo } from '@/src/data/products';
import { LocationDrawer } from '@/src/components/modals/LocationDrawer';

export function Footer() {
  const [reservationOpen, setReservationOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#0e0e0e] text-[#e5e2e1] flex flex-col items-center gap-4 py-8 px-5 w-full text-center border-t border-[#444748] pb-24 md:pb-8">
        <h2 className="font-['Bricolage_Grotesque',sans-serif] text-2xl md:text-3xl font-extrabold uppercase tracking-tighter text-[#e5e2e1]">
          LA DUCA BAR
        </h2>
        <p className="text-base text-[#c4c7c7] font-['Inter',sans-serif]">
          {venueInfo.address} — Tatuapé
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-1">
          <a
            href={venueInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7a7979] hover:text-[#c9c6c5] transition-colors text-xs font-semibold uppercase tracking-widest"
          >
            Instagram
          </a>
          <a
            href={venueInfo.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7a7979] hover:text-[#c9c6c5] transition-colors text-xs font-semibold uppercase tracking-widest"
          >
            Facebook
          </a>
          <button
            onClick={() => setReservationOpen(true)}
            className="text-[#7a7979] hover:text-[#c9c6c5] transition-colors text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            Reservations
          </button>
        </div>
        <p className="text-xs text-[#8e9192] mt-4 font-['Inter',sans-serif]">
          © 2024 La Duca Bar - Tatuapé • Cardápio Digital para Consulta
        </p>
      </footer>

      <LocationDrawer open={reservationOpen} onClose={() => setReservationOpen(false)} />
    </>
  );
}
