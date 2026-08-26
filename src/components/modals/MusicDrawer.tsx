'use client';

import React from 'react';
import { Music, Calendar, Clock, Sparkles } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/src/components/ui/sheet';
import { liveMusicSchedule } from '@/src/data/products';

interface MusicDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MusicDrawer({ open, onClose }: MusicDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        side="bottom"
        className="bg-[#1c1b1b] border-t border-[#444748] text-[#e5e2e1] max-h-[85vh] p-6 md:p-8"
      >
        <SheetHeader className="border-b border-[#444748] pb-4">
          <SheetTitle className="flex items-center gap-2 font-['Bricolage_Grotesque',sans-serif] text-xl font-bold uppercase tracking-tight text-[#e5e2e1]">
            <Music className="w-5 h-5 text-[#c9c6c5]" />
            <span>Programação Musical</span>
          </SheetTitle>
        </SheetHeader>

        <div className="max-w-xl mx-auto flex flex-col gap-6 mt-4">
          <div>
            <h3 className="font-['Bricolage_Grotesque',sans-serif] text-xl font-bold uppercase tracking-tight text-[#e5e2e1]">
              Música Ao Vivo no La Duca
            </h3>
            <p className="text-sm text-[#c4c7c7] mt-1 font-['Inter',sans-serif]">
              Bandas, acústicos e DJs selecionados para criar a atmosfera perfeita no Tatuapé.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {liveMusicSchedule.map((event, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-[#201f1f] border border-[#444748] flex flex-col gap-2 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#c9c6c5]">
                    <Calendar className="w-4 h-4 text-[#8e9192]" />
                    <span>{event.day}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#c4c7c7]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{event.time}</span>
                  </div>
                </div>

                <div className="mt-1">
                  <h4 className="text-base font-bold text-[#e5e2e1] font-['Bricolage_Grotesque',sans-serif]">
                    {event.artist}
                  </h4>
                  <p className="text-xs text-[#c4c7c7] mt-0.5 font-['Inter',sans-serif]">
                    {event.genre}
                  </p>
                </div>

                {event.isLiveNow && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-950/80 border border-red-800 text-[10px] font-bold text-red-300 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-red-400 animate-pulse" />
                    Ao Vivo Hoje
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#201f1f]/60 border border-[#444748]/60 text-xs text-[#c4c7c7] text-center font-['Inter',sans-serif]">
            Couvert artístico pode ser aplicado nos dias de atrações especiais. Consulte a equipe no local.
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

