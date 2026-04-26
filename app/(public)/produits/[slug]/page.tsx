import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ProductConfigurator } from '@/components/ProductConfigurator';
import { ProductDetails } from '@/components/ProductDetails';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug }
  });

  if (!product) return {};

  return {
    title: `${product.name} — Papier Peint Sur Mesure Maroc`,
    description: `${product.name} : papier peint panoramique sur mesure. Prix à partir de ${product.pricePerM2} MAD/m². Livraison gratuite au Maroc.`,
    openGraph: {
      images: [product.images[0]],
      type: 'website',
    }
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true }
  });

  if (!product) {
    notFound();
  }

  const similarProducts = await prisma.product.findMany({
    where: { 
      categoryId: product.categoryId,
      id: { not: product.id },
      isActive: true
    },
    take: 4,
    orderBy: { createdAt: 'desc' },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description || `${product.name} papier peint sur mesure.`,
    "image": product.images,
    "brand": { "@type": "Brand", "name": "Les Maîtres du Peint" },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "MAD",
      "price": product.pricePerM2,
      "availability": "https://schema.org/InStock",
      "seller": { "@type": "Organization", "name": "Les Maîtres du Peint" }
    }
  };

  return (
    <main className="flex-1 w-full bg-white relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      {/* Top Section: Split Layout */}
      <div className="flex flex-col lg:flex-row w-full min-h-[calc(100vh-80px)]">
        
        {/* LEFT: Product Visual (Sticky) */}
        <div className="w-full lg:w-1/2 relative bg-[#F4F2EE] border-b lg:border-b-0 lg:border-r border-[#E8E4DC]">
          <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-80px)] xl:h-[calc(100vh-100px)] flex flex-col p-6 lg:p-10 xl:p-12">
            
            {/* Main Image */}
            <div className="relative flex-1 w-full aspect-square md:aspect-[4/5] lg:aspect-auto rounded-2xl overflow-hidden shadow-sm bg-white min-h-[300px]">
              {product.images[0] && (
                <Image 
                  src={product.images[0]} 
                  alt={`Papier peint ${product.name} - ${product.category?.name || 'Sur mesure'} Maroc`} 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  priority
                />
              )}
              {product.category && (
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] uppercase tracking-widest text-[#B5873B] font-bold">
                  {product.category.name}
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            {product.images.length > 0 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((img: string, i: number) => (
                  <div key={i} className={`relative shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg bg-white overflow-hidden cursor-pointer ${i === 0 ? 'ring-2 ring-[#B5873B]' : 'border border-[#E8E4DC] opacity-70 hover:opacity-100'}`}>
                    <Image src={img} alt={`Thumb ${i+1}`} fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            )}
            
          </div>
        </div>

        {/* RIGHT: Configuration & Details (Scrolls with page) */}
        <div className="w-full lg:w-1/2 flex flex-col p-6 py-10 lg:p-12 xl:p-16">
          <div className="max-w-xl mx-auto lg:ml-0 w-full flex-1">
            <div className="mb-8">
              <h1 className="font-serif text-3xl md:text-5xl text-[#1A1A1A] mb-4 leading-tight">{product.name}</h1>
              <p className="text-[#6b6560] text-lg">
                À partir de <strong className="text-[#B5873B] font-bold text-2xl">{product.pricePerM2.toLocaleString('fr-MA')} MAD</strong> <span className="text-sm">/ m²</span>
              </p>
            </div>

            <div className="mb-12">
              <ProductConfigurator product={product} />
            </div>

            <div className="border-t border-[#E8E4DC] pt-8">
              <ProductDetails product={product} />
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM Section: Similar Products */}
      {similarProducts.length > 0 && (
        <section className="w-full border-t border-[#E8E4DC] bg-[#FAFAF8] py-20 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto px-0 md:px-6">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-4">Vous aimerez aussi</h2>
              <div className="h-[1px] w-[80px] bg-[#B5873B] mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {similarProducts.map((p) => (
                <Link key={p.id} href={`/produits/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-white border border-[#E8E4DC]">
                    {p.images[0] && (
                      <Image 
                        src={p.images[0]} 
                        alt={p.name} 
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-serif text-lg text-[#1A1A1A] group-hover:text-[#B5873B] transition-colors">{p.name}</h3>
                    <p className="text-sm text-[#6b6560] mt-1">À partir de <span className="font-bold text-[#1A1A1A]">{p.pricePerM2} MAD</span> / m²</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
