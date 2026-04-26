"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    question: "Comment calculer les dimensions de mon mur ?",
    answer: "Mesurez la hauteur et la largeur les plus grandes de votre mur. Nous recommandons d'ajouter 5 cm à la largeur et à la hauteur pour avoir une marge lors de la pose."
  },
  {
    question: "Quelle est la qualité du papier peint ?",
    answer: "Nos papiers peints sont imprimés sur un support intissé premium de 150g/m². Ils sont résistants, lavables, écologiques et sans PVC."
  },
  {
    question: "Est-ce facile à poser ?",
    answer: "Oui, la pose est très simple ! La colle s'applique directement sur le mur (technique de l'encollage du mur). Les lés s'alignent bord à bord sans se chevaucher."
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "La fabrication prend 1 à 2 jours ouvrés. La livraison est ensuite assurée sous 24 à 48h selon votre ville au Maroc."
  }
];

export function ProductFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-4 border-t border-[#E8E4DC]">
      <h3 className="font-serif text-xl mb-4 text-[#1A1A1A]">Questions Fréquentes</h3>
      <div className="space-y-2">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-[#E8E4DC] pb-2 last:border-0 last:pb-0">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center py-2 text-left"
            >
              <span className="font-medium text-sm text-[#1A1A1A]">{faq.question}</span>
              <span className="text-[#B5873B] text-2xl font-light leading-none ml-2">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-[#6b6560] leading-relaxed pb-3 pt-1">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
