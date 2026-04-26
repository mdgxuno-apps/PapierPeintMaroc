"use client";
import Link from 'next/link';
import { CartLink } from '@/components/CartLink';
import { FavoritesLink } from '@/components/FavoritesLink';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar({ settings }: { settings: any }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

  return (
    <>
      {/* Announcement Bar */}
      {settings?.promoMessage && (
        <div className="bg-[#1A1A1A] text-[#E8C97A] text-[11px] py-1.5 text-center tracking-[0.2em] uppercase font-medium">
          {settings.promoMessage}
        </div>
      )}

      {/* Navigation */}
      <nav className="px-6 md:px-12 py-6 flex flex-row justify-between items-center border-b border-[#E8E4DC] bg-[#FAFAF8] gap-4">
        <div className="hidden md:flex gap-4 md:gap-8 text-[10px] md:text-[12px] uppercase tracking-widest font-semibold flex-1 basis-0 justify-start">
          <Link href="/collections/tous" className="hover:text-[#B5873B] transition-colors whitespace-nowrap">Collections</Link>
          <Link href="/a-propos" className="hover:text-[#B5873B] transition-colors whitespace-nowrap">À Propos</Link>
        </div>
        
        <div className="flex justify-start md:justify-center shrink-0">
          <Link href="/" className="block text-left md:text-center">
            <h1 className="font-serif italic text-2xl md:text-3xl tracking-tight leading-none text-[#1A1A1A]">{settings?.storeName || 'Les Maîtres du Peint'}</h1>
            <p className="text-[7px] md:text-[9px] uppercase tracking-[0.3em] mt-1 text-[#6b6560]">Papier Peint Panoramique</p>
          </Link>
        </div>

        <div className="flex gap-4 md:gap-8 text-[10px] md:text-[12px] uppercase tracking-widest font-semibold items-center justify-end flex-1 basis-auto md:basis-0">
          <Link href="/contact" className="hover:text-[#B5873B] transition-colors hidden md:block whitespace-nowrap">Contact</Link>
          <FavoritesLink />
          <CartLink />
          <button onClick={() => setIsOpen(true)} className="md:hidden ml-2 flex items-center" aria-label="Menu">
            <Menu strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex justify-between items-center p-6 border-b border-[#E8E4DC]">
          <Link href="/" onClick={() => setIsOpen(false)}>
            <h1 className="font-serif italic text-2xl tracking-tight leading-none text-[#1A1A1A]">{settings?.storeName || 'Les Maîtres du Peint'}</h1>
            <p className="text-[7px] uppercase tracking-[0.3em] mt-1 text-[#6b6560]">Papier Peint Panoramique</p>
          </Link>
          <button onClick={() => setIsOpen(false)} className="text-[#1A1A1A]">
            <X strokeWidth={1.5} size={28} />
          </button>
        </div>
        <nav className="flex flex-col p-8 gap-8 text-xl font-serif">
          <Link href="/collections/tous" onClick={() => setIsOpen(false)} className="hover:text-[#B5873B] transition-colors">Collections</Link>
          <Link href="/a-propos" onClick={() => setIsOpen(false)} className="hover:text-[#B5873B] transition-colors">À propos</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-[#B5873B] transition-colors">Contact</Link>
          <hr className="border-[#E8E4DC]" />
        </nav>
        <div className="p-8">
          <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-green-600 font-medium">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
