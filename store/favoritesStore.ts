import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  pricePerM2: number;
}

interface FavoritesState {
  items: FavoriteItem[];
  addItem: (item: FavoriteItem) => void;
  removeItem: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((state) => {
        if (!state.items.find((i) => i.id === item.id)) {
          return { items: [...state.items, item] };
        }
        return state;
      }),
      removeItem: (id) => set((state) => ({
        items: state.items.filter((i) => i.id !== id)
      })),
      isFavorite: (id) => {
        return get().items.some(i => i.id === id);
      }
    }),
    {
      name: 'favoris-storage',
    }
  )
);
