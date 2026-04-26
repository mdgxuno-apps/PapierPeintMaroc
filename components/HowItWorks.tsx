import { Truck, Palette, Ruler } from "lucide-react";

export function HowItWorks() {
  return (
    <section className="bg-[#1A1A1A] text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-[#E8C97A]">Comment ça marche ?</h2>
          <p className="text-[#E8E4DC]/80 max-w-2xl mx-auto">
            Trois étapes simples pour transformer votre intérieur avec un papier peint unique, sur mesure et de qualité premium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative pointer-events-none">
          <div className="hidden md:block absolute top-[20%] left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-transparent via-[#E8C97A]/30 to-transparent"></div>
          
          <div className="relative pointer-events-auto">
            <div className="w-16 h-16 mx-auto bg-[#B5873B] text-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(181,135,59,0.3)]">
              <Ruler strokeWidth={1.5} size={28} />
            </div>
            <h3 className="font-serif text-xl mb-3">1. Prenez vos mesures</h3>
            <p className="text-sm text-[#E8E4DC]/70 leading-relaxed px-4">
              Mesurez la largeur et la hauteur de votre mur. Lors de la commande, ajoutez notre marge de sécurité recommandée de 5 cm.
            </p>
          </div>

          <div className="relative pointer-events-auto">
            <div className="w-16 h-16 mx-auto bg-[#B5873B] text-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(181,135,59,0.3)]">
              <Palette strokeWidth={1.5} size={28} />
            </div>
            <h3 className="font-serif text-xl mb-3">2. Choisissez votre design</h3>
            <p className="text-sm text-[#E8E4DC]/70 leading-relaxed px-4">
              Explorez nos collections et sélectionnez le motif qui vous inspire. Notre outil de recadrage s'occupe du reste.
            </p>
          </div>

          <div className="relative pointer-events-auto">
            <div className="w-16 h-16 mx-auto bg-[#B5873B] text-white rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(181,135,59,0.3)]">
              <Truck strokeWidth={1.5} size={28} />
            </div>
            <h3 className="font-serif text-xl mb-3">3. Recevez et posez</h3>
            <p className="text-sm text-[#E8E4DC]/70 leading-relaxed px-4">
              Livraison rapide partout au Maroc. Pose facile en bord à bord grâce à notre papier intissé premium (colle sur le mur).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
