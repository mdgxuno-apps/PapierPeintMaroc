"use client";

import { Instagram, Facebook } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4 text-center">Contactez-nous</h1>
        <p className="text-[#6b6560] text-center mb-12 max-w-xl mx-auto">
          Vous avez une question, besoin d&apos;un devis sur mesure ou d&apos;assistance ? 
          Notre équipe est à votre disposition pour vous accompagner dans votre projet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E8E4DC]">
               <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">WhatsApp</h3>
               <p className="text-[#6b6560] text-sm mb-4">La méthode la plus rapide pour nous joindre. Envoyez nous vos dimensions ou des photos de votre intérieur.</p>
               <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" className="inline-block w-full py-3 bg-[#25D366] text-white rounded-xl text-center font-bold text-sm hover:bg-[#1EBE5D] transition-colors">
                  Discuter sur WhatsApp
               </a>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E8E4DC]">
               <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">Appelez-nous</h3>
               <p className="text-[#6b6560] text-sm mb-4">Du lundi au samedi, de 9h00 à 19h00.</p>
               <a href="tel:+212600000000" className="inline-block w-full py-3 border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-xl text-center font-bold text-sm hover:bg-[#1A1A1A] hover:text-white transition-colors">
                  +212 6 00 00 00 00
               </a>
            </div>
            
            <div className="bg-[#1A1A1A] p-6 rounded-2xl shadow-sm text-center">
               <h3 className="font-serif text-xl text-[#E8C97A] mb-2">Email</h3>
               <a href="mailto:contact@maitresdupeint.ma" className="text-white hover:text-[#B5873B] transition-colors text-sm">
                 contact@maitresdupeint.ma
               </a>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E8E4DC] text-center">
               <h3 className="font-serif text-xl text-[#1A1A1A] mb-4">Réseaux Sociaux</h3>
               <div className="flex justify-center gap-6">
                 <a href="https://www.instagram.com/papierpeint_panoramique_maroc" target="_blank" rel="noopener noreferrer" className="text-[#6b6560] hover:text-[#B5873B] transition-colors" aria-label="Instagram">
                   <Instagram size={28} />
                 </a>
                 <a href="https://web.facebook.com/LesMaitresDuPeint/" target="_blank" rel="noopener noreferrer" className="text-[#6b6560] hover:text-[#B5873B] transition-colors" aria-label="Facebook">
                   <Facebook size={28} />
                 </a>
               </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-[#E8E4DC]">
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-6">Envoyez un message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Nom complet</label>
                  <input type="text" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" required placeholder="Ex: Karim Alaoui" />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Email</label>
                  <input type="email" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" required placeholder="votre@email.com" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Téléphone</label>
                <input type="tel" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" required placeholder="06 00 00 00 00" />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Message</label>
                <textarea rows={5} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" required placeholder="Décrivez votre demande..."></textarea>
              </div>

              <button type="button" onClick={() => alert('Message envoyé ! Nous vous répondrons dans les plus brefs délais.')} className="w-full py-4 bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-[0.2em] text-[12px] md:text-[13px] hover:bg-[#B5873B] hover:text-white transition-all shadow-lg mt-8">
                Envoyer le message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
