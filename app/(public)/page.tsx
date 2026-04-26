import Link from 'next/link';
import Image from 'next/image';
import { getSettings } from '@/app/actions/settingsActions';
import { prisma } from '@/lib/prisma';
import { ProductFAQ } from '@/components/ProductFAQ';
import { HowItWorks } from '@/components/HowItWorks';
import { LeadCapture } from '@/components/LeadCapture';
import { Testimonials } from '@/components/Testimonials';
import { TrustLogos } from '@/components/TrustLogos';

export default async function HomePage() {
  const settings = await getSettings();
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || settings?.whatsappNumber || '';

  const heroImage1 = settings?.heroImage1 || "https://picsum.photos/seed/oasis/1200/800";

  let featuredProducts = await prisma.product.findMany({
    where: { isFeatured: true, isActive: true },
    include: { category: true },
    take: 6,
  });

  if (featuredProducts.length === 0) {
    featuredProducts = await prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
      take: 6,
    });
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 to-stone-900/40 z-10" />
        <Image src={heroImage1} alt="Papier peint panoramique luxe Maroc" fill className="object-cover" priority referrerPolicy="no-referrer" />
        <div className="relative z-20 text-center text-white px-6 max-w-3xl pt-24">
          <p className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-4">Livraison gratuite partout au Maroc</p>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            L&apos;art de décorer<br />vos murs, sur mesure
          </h1>
          <p className="text-lg text-stone-200 mb-8 max-w-xl mx-auto">
            Plus de 500 modèles de papiers peints panoramiques. Prix calculé selon vos dimensions exactes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/collections/tous" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-medium text-lg transition-colors">
              Voir nos collections
            </Link>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="border border-white text-white hover:bg-white/10 px-8 py-4 rounded-full font-medium text-lg transition-colors inline-block leading-[1.75rem]">
              Devis gratuit
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-stone-900 text-white py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16 text-center">
          <div><p className="text-2xl font-bold text-amber-400">+500</p><p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Modèles</p></div>
          <div><p className="text-2xl font-bold text-amber-400">+1000</p><p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Clients satisfaits</p></div>
          <div><p className="text-2xl font-bold text-amber-400">Gratuite</p><p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Livraison au Maroc</p></div>
          <div><p className="text-2xl font-bold text-amber-400">Sur mesure</p><p className="text-xs text-stone-400 mt-1 uppercase tracking-wider">Installation</p></div>
        </div>
      </section>

      {/* Trust Logos */}
      <TrustLogos />

      {/* Nos Collections */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] mb-4">Nos Collections</h2>
            <p className="text-[#6b6560] max-w-2xl mx-auto uppercase tracking-widest text-sm">
              Découvrez nos modèles les plus populaires
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/produits/${product.slug}`} className="group block">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F4F2EE] mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                  {product.images[0] && (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  )}
                  {product.category && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] uppercase tracking-widest font-bold text-[#B5873B]">
                      {product.category.name}
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-2 group-hover:text-[#B5873B] transition-colors">{product.name}</h3>
                  <p className="text-sm font-medium text-[#1A1A1A]">
                    À partir de <span className="text-[#B5873B] font-bold">{product.pricePerM2} MAD</span> / m²
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/collections/tous" className="inline-block bg-[#1A1A1A] text-white hover:bg-[#B5873B] px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors">
              Voir tous nos modèles
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <HowItWorks />

      {/* Testimonials */}
      <Testimonials />

      {/* Lead Capture Newsletter */}
      <LeadCapture />

      {/* Additional Info Section: FAQ */}
      <section className="bg-white border-t border-[#E8E4DC] relative z-10 w-full mt-auto">
        <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 w-full">
          <ProductFAQ />
        </div>
      </section>
    </main>
  );
}
