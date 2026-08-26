'use client';

import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, ArrowRight, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/src/components/ui/sheet';
import { Input } from '@/src/components/ui/input';
import { products } from '@/src/data/products';
import { categories } from '@/src/data/categories';
import { formatCurrency } from '@/src/utils/currency';

interface SearchDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDrawer({ open, onClose }: SearchDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const filteredCategories = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        (c.description && c.description.toLowerCase().includes(term))
    );
  }, [searchTerm]);

  const handleSelect = () => {
    onClose();
    setSearchTerm('');
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        side="top"
        className="bg-[#141313] border-b border-[#444748] text-[#e5e2e1] max-h-[85vh] p-5 md:p-6"
      >
        <SheetHeader className="border-b-0 pb-2">
          <SheetTitle className="font-['Bricolage_Grotesque',sans-serif] text-xl font-bold uppercase tracking-tight text-[#e5e2e1]">
            Buscar no Cardápio
          </SheetTitle>
        </SheetHeader>

        <div className="max-w-2xl mx-auto flex flex-col gap-6 mt-2">
          <div className="relative flex items-center w-full">
            <SearchIcon className="absolute left-3.5 w-5 h-5 text-[#8e9192] pointer-events-none" />
            <Input
              placeholder="Busque por prato, bebida ou ingrediente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              className="pl-11 pr-10 py-3 text-sm bg-[#201f1f] border-[#444748] text-[#e5e2e1] placeholder:text-[#8e9192] rounded-xl focus-visible:ring-1 focus-visible:ring-[#c9c6c5]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 p-1 rounded-full text-[#8e9192] hover:text-[#e5e2e1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {searchTerm.trim() === '' ? (
            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-widest text-[#8e9192] font-bold font-['Inter',sans-serif]">
                Categorias Populares
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/categoria/${category.slug}`}
                    onClick={handleSelect}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#201f1f] border border-[#444748] hover:border-[#8e9192] transition-colors"
                  >
                    <span className="text-sm font-semibold text-[#e5e2e1]">
                      {category.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#8e9192]" />
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(85vh-180px)] pr-1">
              {filteredCategories.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs uppercase tracking-widest text-[#8e9192] font-bold font-['Inter',sans-serif]">
                    Categorias ({filteredCategories.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredCategories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/categoria/${category.slug}`}
                        onClick={handleSelect}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#201f1f] border border-[#444748] hover:border-[#8e9192] transition-colors"
                      >
                        <div className="w-10 h-10 rounded-md overflow-hidden relative flex-shrink-0">
                          <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-[#e5e2e1]">
                            {category.name}
                          </span>
                          <span className="text-xs text-[#c4c7c7] line-clamp-1">
                            {category.description}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <h4 className="text-xs uppercase tracking-widest text-[#8e9192] font-bold font-['Inter',sans-serif]">
                  Produtos ({filteredProducts.length})
                </h4>
                {filteredProducts.length === 0 ? (
                  <div className="py-8 text-center text-[#8e9192] text-sm font-['Inter',sans-serif]">
                    Nenhum item encontrado para &ldquo;{searchTerm}&rdquo;
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {filteredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/categoria/${product.categoryId}`}
                        onClick={handleSelect}
                        className="flex items-center gap-4 p-3 rounded-xl bg-[#201f1f] border border-[#444748] hover:border-[#8e9192] transition-colors"
                      >
                        {product.image && (
                          <div className="w-14 h-14 rounded-lg overflow-hidden relative flex-shrink-0 bg-[#0e0e0e]">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                        )}
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center gap-2">
                            <h5 className="text-sm font-semibold text-[#e5e2e1] truncate">
                              {product.name}
                            </h5>
                            {product.badge && (
                              <span className="bg-[#c9c6c5]/20 text-[#c9c6c5] text-[9px] uppercase px-1.5 py-0.5 rounded font-bold whitespace-nowrap">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#c4c7c7] line-clamp-1 mt-0.5 font-['Inter',sans-serif]">
                            {product.description}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-sm font-semibold text-[#e5e2e1] font-['Inter',sans-serif]">
                            {formatCurrency(product.price)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

