import { Star } from "lucide-react";

const testimonials = [
  { name: "Fatima Zahra B.", city: "Casablanca", rating: 5, text: "Absolument magnifique ! Mon salon a été transformé. La pose était rapide et professionnelle.", date: "Mars 2026" },
  { name: "Youssef M.", city: "Rabat", rating: 5, text: "Service impeccable, qualité premium. Le calculateur de prix en ligne est très pratique.", date: "Février 2026" },
  { name: "Nadia K.", city: "Marrakech", rating: 5, text: "Livraison rapide, image fidèle à la photo. Je recommande vivement !", date: "Janvier 2026" },
  { name: "Omar H.", city: "Casablanca", rating: 5, text: "Deuxième commande chez Les Maîtres du Peint. Toujours aussi satisfait.", date: "Avril 2026" },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-[#1A1A1A]">Ce que disent nos clients</h2>
          <p className="text-[#6b6560] max-w-2xl mx-auto">
            Découvrez les retours de nos clients partout au Maroc. Plus de 1000 espaces transformés.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-[#F4F2EE] p-6 rounded-2xl">
              <div className="flex gap-1 mb-4 text-[#B5873B]">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-[#6b6560] text-sm italic mb-6">&quot;{t.text}&quot;</p>
              <div>
                <p className="font-bold text-[#1A1A1A] text-sm">{t.name}</p>
                <p className="text-xs text-[#6b6560]">{t.city} • {t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
