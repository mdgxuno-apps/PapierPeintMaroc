"use client"
import { useState } from 'react';

export function ProductDetails({ product }: { product: any }) {
  const [descExpanded, setDescExpanded] = useState(false);
  const [shippingExpanded, setShippingExpanded] = useState(false);

  return (
    <div className="space-y-6 mt-10 text-[#1A1A1A] border-t border-[#E8E4DC] pt-8">
      <div className="space-y-2">
         {product.articleNumber && (
           <p className="text-xs text-[#6b6560]">Numéro d'article : <span className="font-medium text-[#1A1A1A]">{product.articleNumber}</span></p>
         )}
         {product.originalTitle && (
            <p className="text-xs text-[#6b6560]">Titre original : <span className="font-medium text-[#1A1A1A]">{product.originalTitle}</span></p>
         )}
      </div>

      <div className="pt-4 border-t border-[#E8E4DC]">
         <button 
           className="w-full flex justify-between items-center py-2 text-left font-serif text-lg"
           onClick={() => setDescExpanded(!descExpanded)}
         >
           Description
           <span className="text-[#B5873B] text-2xl font-light leading-none">{descExpanded ? '−' : '+'}</span>
         </button>
         {descExpanded && (
            <p className="text-sm text-[#6b6560] leading-relaxed whitespace-pre-wrap mt-4 animate-in fade-in duration-300">
              {product.description}
            </p>
         )}
      </div>

      {product.shippingInfo && (
         <div className="pt-4 border-t border-[#E8E4DC]">
            <button 
              className="w-full flex justify-between items-center py-2 text-left font-serif text-lg"
              onClick={() => setShippingExpanded(!shippingExpanded)}
            >
              Livraison et expédition
              <span className="text-[#B5873B] text-2xl font-light leading-none">{shippingExpanded ? '−' : '+'}</span>
            </button>
            {shippingExpanded && (
              <p className="text-sm text-[#6b6560] leading-relaxed whitespace-pre-wrap mt-4 animate-in fade-in duration-300">
                {product.shippingInfo}
              </p>
            )}
         </div>
      )}
    </div>
  );
}
