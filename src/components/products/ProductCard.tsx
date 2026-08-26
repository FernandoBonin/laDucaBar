import React from 'react';
import Image from 'next/image';
import { Product } from '@/src/types';
import { formatCurrency } from '@/src/utils/currency';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-row bg-[#201f1f] rounded-xl overflow-hidden border border-[#444748] hover:border-[#8e9192] transition-colors group">
      {/* Product Image on Left (1/3 width, min-w 120px on mobile, responsive) */}
      {product.image ? (
        <div className="w-1/3 min-w-[120px] max-w-[180px] aspect-square relative flex-shrink-0 bg-[#0e0e0e]">
          <Image
            src={product.image}
            alt={product.alt || product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 130px, 180px"
          />
        </div>
      ) : (
        <div className="w-1/3 min-w-[120px] aspect-square bg-[#1c1b1b] flex items-center justify-center text-[#8e9192] text-xs">
          La Duca
        </div>
      )}

      {/* Product Content on Right (2/3 width) */}
      <div className="w-2/3 flex-grow p-4 md:p-5 flex flex-col justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-['Bricolage_Grotesque',sans-serif] text-base md:text-lg font-bold text-[#e5e2e1] leading-snug">
              {product.name}
            </h3>
            {product.badge && (
              <span className="bg-[#c9c6c5]/20 text-[#c9c6c5] text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm tracking-wider whitespace-nowrap flex-shrink-0">
                {product.badge}
              </span>
            )}
          </div>

          <p className="font-['Inter',sans-serif] text-xs md:text-sm text-[#c4c7c7] line-clamp-2 md:line-clamp-3 leading-relaxed">
            {product.description}
          </p>

          {product.portionSize && (
            <span className="text-[11px] text-[#8e9192] font-medium">
              Porção: {product.portionSize}
            </span>
          )}
        </div>

        {/* Informative Price Display */}
        <div className="flex justify-end items-center mt-3 pt-2 border-t border-[#444748]/40">
          <span className="font-['Inter',sans-serif] text-base md:text-lg font-semibold text-[#e5e2e1] tracking-wide">
            {formatCurrency(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
