import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  pricePerM2: number;
  hauteur: number;
  largeur: number;
  surface: number;
  unitPrice: number; // total price for this dimension configuration (surface * pricePerM2)
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((state) => {
        // Since dimensions make items unique, we don't just increment quantity unless identical
        const id = `${item.productId}-${item.hauteur}-${item.largeur}`;
        const existingItem = state.items.find((i) => i.id === id);

        if (existingItem) {
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
          };
        }
        return { items: [...state.items, { ...item, id }] };
      }),
      removeItem: (id) => set((state) => ({
        items: state.items.filter((i) => i.id !== id),
      })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        return get().items.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
      },
    }),
    {
      name: 'panier-storage',
    }
  )
);
