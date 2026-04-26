"use client";

import Link from 'next/link';
import { useFavoritesStore } from '@/store/favoritesStore';
import { useEffect, useState } from 'react';

export function FavoritesLink() {
  const [mounted, setMounted] = useState(false);
  const items = useFavoritesStore((state) => state.items);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <Link href="/favoris" className="hover:text-[#B5873B] transition-colors relative hidden sm:block">
      FAVORIS
      {mounted && items.length > 0 && (
        <span className="absolute -top-2 -right-3 bg-[#B5873B] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
          {items.length}
        </span>
      )}
    </Link>
  );
}
