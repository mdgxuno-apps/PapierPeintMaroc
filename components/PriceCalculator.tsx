"use client"
import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"

interface PriceCalculatorProps {
  pricePerM2: number
  minHauteur: number
  maxHauteur: number
  minLargeur: number
  maxLargeur: number
  onDimensionsChange?: (h: number, l: number, price: number) => void
  onAddToCart?: (h: number, l: number, price: number, quantity: number) => void
  onBuyNow?: (h: number, l: number, price: number, quantity: number) => void
  onToggleFavorite?: () => void
  isFavorite?: boolean
}

export function PriceCalculator({
  pricePerM2, 
  minHauteur, 
  maxHauteur, 
  minLargeur, 
  maxLargeur, 
  onDimensionsChange,
  onAddToCart,
  onBuyNow,
  onToggleFavorite,
  isFavorite = false
}: PriceCalculatorProps) {
  const [hauteur, setHauteur] = useState(minHauteur + (maxHauteur - minHauteur) / 2)
  const [largeur, setLargeur] = useState(minLargeur + (maxLargeur - minLargeur) / 2)
  const [quantity, setQuantity] = useState(1)

  const surface = parseFloat((hauteur * largeur).toFixed(2))
  const unitPrice = parseFloat((surface * pricePerM2).toFixed(2))
  const price = parseFloat((unitPrice * quantity).toFixed(2))

  const handleChange = useCallback((h: number, l: number) => {
    const s = parseFloat((h * l).toFixed(2))
    const p = parseFloat((s * pricePerM2).toFixed(2))
    if (onDimensionsChange) onDimensionsChange(h, l, p)
  }, [pricePerM2, onDimensionsChange])

  useEffect(() => {
    // Initial call
    handleChange(hauteur, largeur)
  }, [])

  const hauteurPercentage = ((hauteur - minHauteur) / (maxHauteur - minHauteur)) * 100;
  const largeurPercentage = ((largeur - minLargeur) / (maxLargeur - minLargeur)) * 100;

  return (
    <div className="w-full flex flex-col justify-between">
      <div>
        <div className="mb-6 flex justify-between items-start">
          <div>
            <h3 className="font-serif text-3xl mb-2 text-[#1A1A1A]">Calculateur de Devis</h3>
            <p className="text-sm text-[#6b6560] leading-relaxed">
              Configurez les dimensions de votre mur pour obtenir un prix instantané.
            </p>
          </div>
          {onToggleFavorite && (
            <button 
              onClick={onToggleFavorite}
              className={`p-3 rounded-full border transition-colors ${isFavorite ? 'bg-[#B5873B]/10 border-[#B5873B] text-[#B5873B]' : 'bg-white border-[#E8E4DC] text-[#6b6560] hover:text-[#B5873B]'}`}
              title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>
          )}
        </div>

        <div className="space-y-6">
          {/* Dimension Control 1: Hauteur */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]">Hauteur (m)</span>
              <span className="font-serif text-2xl text-[#1A1A1A]">
                {hauteur.toFixed(2)} <span className="text-xs text-[#6b6560]">m</span>
              </span>
            </div>
            
            <div className="relative w-full h-11 flex items-center">
              <input
                type="range"
                min={minHauteur}
                max={maxHauteur}
                step={0.01}
                value={hauteur}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)
                  setHauteur(v)
                  handleChange(v, largeur)
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="h-1 w-full bg-[#E8E4DC] rounded-full relative pointer-events-none">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#B5873B] rounded-full"
                  style={{ width: `${hauteurPercentage}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-[#B5873B] rounded-full shadow-md z-10"
                  style={{ left: `calc(${hauteurPercentage}% - 10px)` }}
                ></div>
              </div>
            </div>

            <div className="flex gap-4">
               <input 
                 type="number" 
                 value={hauteur} 
                 onChange={(e) => {
                   let v = parseFloat(e.target.value);
                   if (isNaN(v)) return;
                   setHauteur(v);
                   handleChange(v, largeur);
                 }}
                 className="flex-1 w-full border border-[#E8E4DC] rounded p-2 text-center text-sm font-medium focus:outline-none focus:border-[#B5873B]"
               />
            </div>

            <div className="flex justify-between text-[10px] text-[#6b6560] font-medium">
              <span>MIN {minHauteur.toFixed(2)}m</span>
              <span>MAX {maxHauteur.toFixed(2)}m</span>
            </div>
          </div>

          {/* Dimension Control 2: Largeur */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]">Largeur (m)</span>
              <span className="font-serif text-2xl text-[#1A1A1A]">
                {largeur.toFixed(2)} <span className="text-xs text-[#6b6560]">m</span>
              </span>
            </div>
            
            <div className="relative w-full h-11 flex items-center">
              <input
                type="range"
                min={minLargeur}
                max={maxLargeur}
                step={0.01}
                value={largeur}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)
                  setLargeur(v)
                  handleChange(hauteur, v)
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="h-1 w-full bg-[#E8E4DC] rounded-full relative pointer-events-none">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#B5873B] rounded-full"
                  style={{ width: `${largeurPercentage}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-[#B5873B] rounded-full shadow-md z-10"
                  style={{ left: `calc(${largeurPercentage}% - 10px)` }}
                ></div>
              </div>
            </div>

            <div className="flex gap-4">
               <input 
                 type="number" 
                 value={largeur} 
                 onChange={(e) => {
                   let v = parseFloat(e.target.value);
                   if (isNaN(v)) return;
                   setLargeur(v);
                   handleChange(hauteur, v);
                 }}
                 className="flex-1 w-full border border-[#E8E4DC] rounded p-2 text-center text-sm font-medium focus:outline-none focus:border-[#B5873B]"
               />
            </div>

            <div className="flex justify-between text-[10px] text-[#6b6560] font-medium">
              <span>MIN {minLargeur.toFixed(2)}m</span>
              <span>MAX {maxLargeur.toFixed(2)}m</span>
            </div>
          </div>
          
          {/* Quantity selector */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]">Quantité</span>
            <div className="flex items-center border border-[#E8E4DC] rounded-lg">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex flex-col justify-center items-center text-lg hover:bg-[#F4F2EE] transition-colors rounded-l-lg"
              >
                −
              </button>
              <div className="w-12 text-center font-bold text-sm">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex justify-center items-center text-lg hover:bg-[#F4F2EE] transition-colors rounded-r-lg"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <div className="bg-white border-2 border-[#B5873B]/20 p-5 rounded-2xl shadow-inner relative overflow-hidden">
          {/* Subtle animated background hint */}
          <motion.div 
            className="absolute -right-12 -top-12 w-32 h-32 bg-[#E8C97A]/10 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <div className="flex justify-between items-center mb-3 relative z-10">
            <span className="text-[11px] text-[#6b6560] uppercase tracking-widest">Surface {quantity > 1 ? `(${quantity}x)` : ''}</span>
            <span className="font-bold text-sm text-[#1A1A1A]">{(surface * quantity).toFixed(2)} m²</span>
          </div>
          <div className="h-px bg-[#E8E4DC] w-full mb-3 relative z-10"></div>
          
          <div className="flex justify-between items-end relative z-10">
            <div>
              <span className="text-xs text-[#6b6560] uppercase tracking-widest block">Prix Total</span>
              <AnimatePresence mode="popLayout">
                <motion.span 
                  key={price}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-3xl font-bold text-[#B5873B] inline-block"
                >
                  {price.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="font-bold mb-1 text-[#1A1A1A]">MAD</span>
          </div>
          <p className="text-[10px] text-[#6b6560] mt-2 italic text-center relative z-10">* Installation incluse sur Casablanca</p>
        </div>

        <div className="grid grid-cols-2 gap-3 hidden md:grid">
          <button 
            onClick={() => onAddToCart && onAddToCart(hauteur, largeur, unitPrice, quantity)}
            className="w-full py-4 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-xl font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] hover:bg-[#F4F2EE] transition-all"
          >
            Ajouter au panier
          </button>
          
          <button 
            onClick={() => onBuyNow && onBuyNow(hauteur, largeur, unitPrice, quantity)}
            className="w-full py-4 bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] hover:bg-[#B5873B] hover:text-white transition-all shadow-lg"
          >
            Acheter maintenant
          </button>
        </div>

        {/* Mobile sticky button */}
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white border-t border-[#E8E4DC] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:hidden">
          <div className="flex justify-between items-center mb-2 px-2">
            <span className="text-sm font-medium text-[#6b6560]">{(surface * quantity).toFixed(2)} m²</span>
            <span className="text-xl font-serif font-bold text-[#B5873B]">{price.toLocaleString('fr-MA')} MAD</span>
          </div>
          <button 
            onClick={() => onAddToCart && onAddToCart(hauteur, largeur, unitPrice, quantity)}
            className="w-full bg-[#1A1A1A] text-[#E8C97A] py-3.5 rounded-xl font-bold uppercase tracking-[0.1em] text-[12px]"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  )
}
