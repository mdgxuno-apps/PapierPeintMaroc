"use client";

import { useFavoritesStore } from '@/store/favoritesStore';
import Link from 'next/link';
import Image from 'next/image';

export default function FavorisPage() {
  const { items, removeItem } = useFavoritesStore();

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex-1">
      <h1 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-10 border-b border-[#E8E4DC] pb-4">
        Vos Favoris
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#6b6560] mb-6">Vous n'avez pas encore d'articles favoris.</p>
          <Link href="/collections/tous" className="inline-block border border-[#1A1A1A] text-[#1A1A1A] px-8 py-3 text-xs uppercase tracking-widest font-bold hover:bg-[#1A1A1A] hover:text-white transition-colors">
            Découvrir la collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F4F2EE] mb-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <button
                   onClick={(e) => {
                     e.preventDefault();
                     removeItem(item.id);
                   }}
                   className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full shadow-sm text-red-500 hover:text-red-700 transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </button>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-lg text-[#1A1A1A] mb-1">{item.name}</h3>
                <p className="text-sm text-[#6b6560] mb-4">À partir de {item.pricePerM2.toLocaleString('fr-MA')} MAD / m²</p>
                <Link href={`/produits/${item.slug}`} className="text-xs uppercase tracking-widest font-bold border-b border-[#1A1A1A] pb-1 hover:text-[#B5873B] hover:border-[#B5873B] transition-colors">
                  Voir en détail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
