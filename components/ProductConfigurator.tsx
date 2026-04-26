"use client"
import { useCartStore } from '@/store/cartStore';
import { useFavoritesStore } from '@/store/favoritesStore';
import { PriceCalculator } from './PriceCalculator';
import { useRouter } from 'next/navigation';

interface ProductConfiguratorProps {
  product: {
    id: string;
    name: string;
    slug: string;
    images: string[];
    pricePerM2: number;
    minHauteur: number;
    maxHauteur: number;
    minLargeur: number;
    maxLargeur: number;
  }
}

export function ProductConfigurator({ product }: ProductConfiguratorProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { items: favItems, addItem: addFav, removeItem: removeFav, isFavorite } = useFavoritesStore();
  const router = useRouter();

  const handleAddToCart = (hauteur: number, largeur: number, unitPrice: number, quantity: number) => {
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] || '',
      pricePerM2: product.pricePerM2,
      hauteur,
      largeur,
      surface: Number((hauteur * largeur).toFixed(2)),
      unitPrice,
      quantity
    });
    // Optionnel : ne pas rediriger mais afficher un toast
  };

  const handleBuyNow = (hauteur: number, largeur: number, unitPrice: number, quantity: number) => {
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] || '',
      pricePerM2: product.pricePerM2,
      hauteur,
      largeur,
      surface: Number((hauteur * largeur).toFixed(2)),
      unitPrice,
      quantity
    });
    router.push('/panier');
  };

  const handleToggleFavorite = () => {
    if (isFavorite(product.id)) {
      removeFav(product.id);
    } else {
      addFav({
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: product.images[0] || '',
        pricePerM2: product.pricePerM2
      });
    }
  };

  return (
    <PriceCalculator 
      pricePerM2={product.pricePerM2}
      minHauteur={product.minHauteur}
      maxHauteur={product.maxHauteur}
      minLargeur={product.minLargeur}
      maxLargeur={product.maxLargeur}
      onAddToCart={handleAddToCart}
      onBuyNow={handleBuyNow}
      onToggleFavorite={handleToggleFavorite}
      isFavorite={isFavorite(product.id)}
    />
  );
}
