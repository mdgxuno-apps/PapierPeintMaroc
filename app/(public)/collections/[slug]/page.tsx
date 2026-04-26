import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';
import { FadeIn } from '@/components/FadeIn';

export async function generateMetadata() {
  return {
    title: `Nos Collections — Papier Peint Panoramique Maroc`,
    description: `Découvrez notre collection de papiers peints panoramique sur mesure livré partout au Maroc.`,
  }
}

export default async function CollectionsPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    include: { category: true }
  });

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">Notre Collection</h1>
        <p className="text-[#6b6560] text-sm md:text-base uppercase tracking-widest">L&apos;art panoramique sur mesure</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
        {products.map((product: any, index: number) => (
          <FadeIn key={product.id} delay={index * 0.05}>
            <Link href={`/produits/${product.slug}`} className="group block">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F4F2EE] mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                {product.images[0] && (
                  <Image
                    src={product.images[0]}
                    alt={`Papier peint ${product.name} - ${product.category?.name} sur mesure Maroc`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                )}
                {product.isFeatured && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[9px] uppercase tracking-widest font-bold text-[#B5873B]">
                    Vedette
                  </div>
                )}
              </div>
              <div className="text-center">
                <p className="text-[10px] text-[#6b6560] uppercase tracking-widest mb-1">{product.category?.name}</p>
                <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2 group-hover:text-[#B5873B] transition-colors">{product.name}</h2>
                <p className="text-sm font-medium text-[#1A1A1A]">
                  À partir de <span className="text-[#B5873B] font-bold">{product.pricePerM2} MAD</span> / m²
                </p>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
