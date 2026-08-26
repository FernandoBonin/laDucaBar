'use client';

import React from 'react';
import { MapPin, Clock, Phone, Navigation, Instagram, Facebook } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/src/components/ui/sheet';
import { venueInfo } from '@/src/data/products';

interface LocationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function LocationDrawer({ open, onClose }: LocationDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        side="bottom"
        className="bg-[#1c1b1b] border-t border-[#444748] text-[#e5e2e1] max-h-[85vh] p-6 md:p-8"
      >
        <SheetHeader className="border-b border-[#444748] pb-4">
          <SheetTitle className="flex items-center gap-2 font-['Bricolage_Grotesque',sans-serif] text-xl font-bold uppercase tracking-tight text-[#e5e2e1]">
            <MapPin className="w-5 h-5 text-[#c9c6c5]" />
            <span>Localização & Contato</span>
          </SheetTitle>
        </SheetHeader>

        <div className="max-w-xl mx-auto flex flex-col gap-6 mt-4">
          <div>
            <h3 className="font-['Bricolage_Grotesque',sans-serif] text-xl font-bold uppercase tracking-tight text-[#e5e2e1]">
              {venueInfo.name}
            </h3>
            <p className="text-sm text-[#c4c7c7] mt-1 flex items-center gap-1.5 font-['Inter',sans-serif]">
              <MapPin className="w-4 h-4 text-[#8e9192] flex-shrink-0" />
              <span>{venueInfo.address} — {venueInfo.city}</span>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#201f1f] border border-[#444748] flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9c6c5] font-['Inter',sans-serif]">
              <Clock className="w-4 h-4 text-[#8e9192]" />
              <span>Horários de Funcionamento</span>
            </div>
            <div className="flex flex-col gap-1.5 text-xs text-[#c4c7c7] font-['Inter',sans-serif]">
              {venueInfo.hours.map((h, i) => (
                <div key={i} className="flex justify-between py-1 border-b border-[#444748]/40 last:border-0">
                  <span>{h.split(':')[0]}</span>
                  <span className="text-[#e5e2e1] font-medium">{h.substring(h.indexOf(':') + 1).trim()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#201f1f] border border-[#444748] flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c9c6c5] font-['Inter',sans-serif]">
              <Phone className="w-4 h-4 text-[#8e9192]" />
              <span>Reservas & Informações</span>
            </div>
            <p className="text-sm text-[#e5e2e1] font-medium font-['Inter',sans-serif]">
              Telefone: {venueInfo.phone}
            </p>
            <div className="flex gap-4 mt-1 font-['Inter',sans-serif]">
              <a
                href={venueInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href={venueInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[#c4c7c7] hover:text-[#e5e2e1] transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('La Duca Bar Rua Monte Serrat 1070 Tatuape')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-[#c9c6c5] text-[#141313] font-bold text-sm hover:bg-white transition-colors font-['Inter',sans-serif]"
          >
            <Navigation className="w-4 h-4" />
            <span>Abrir no Google Maps / Waze</span>
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}

