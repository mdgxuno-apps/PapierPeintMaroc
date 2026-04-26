"use client";
import { useCartStore } from "@/store/cartStore";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, removeItem, getTotal, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientCity: "",
    clientAddress: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getTotal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items,
          totalAmount: total,
        }),
      });

      if (!response.ok) throw new Error("Erreur lors de la commande");

      const msg = `Bonjour, je souhaite commander :\n${items.map((i) => `• ${i.quantity}x ${i.productName} — ${i.hauteur}m × ${i.largeur}m = ${i.unitPrice * i.quantity} MAD`).join("\n")}\n\nTotal : ${total} MAD\nNom : ${formData.clientName}\nTél : ${formData.clientPhone}\nVille : ${formData.clientCity}`;
      const url = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

      clearCart();
      window.location.assign(url);
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-3xl mb-4">Votre panier est vide</h1>
        <p className="text-[#6b6560] mb-8">
          Découvrez nos collections pour habiller vos murs.
        </p>
        <Link
          href="/collections/tous"
          className="inline-block py-3 px-8 bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#B5873B] hover:text-white transition-all"
        >
          Découvrir
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20 lg:flex gap-12">
      <div className="lg:w-3/5 mb-12 lg:mb-0">
        <h1 className="font-serif text-3xl mb-8">Votre Panier</h1>

        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 md:gap-6 p-4 md:p-6 bg-white border border-[#E8E4DC] rounded-2xl relative"
            >
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-4 right-4 text-xs font-medium text-[#6b6560] hover:text-red-500 transition-colors uppercase tracking-widest"
              >
                Retirer
              </button>

              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shrink-0">
                <Image
                  src={item.productImage}
                  alt={item.productName}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between flex-1">
                <div className="pr-16 md:pr-20">
                  <h3 className="font-serif text-lg md:text-xl font-medium mb-1">
                    {item.quantity > 1 && (
                      <span className="mr-2 text-[#B5873B] font-bold">
                        {item.quantity}x
                      </span>
                    )}
                    {item.productName}
                  </h3>
                  <p className="text-xs text-[#6b6560] uppercase tracking-widest mb-2">
                    {item.hauteur}m × {item.largeur}m
                  </p>
                  <p className="text-xs text-[#1A1A1A] bg-[#F4F2EE] inline-block px-2 py-1 rounded">
                    Surface: {item.surface} m²
                  </p>
                </div>

                <div className="text-right mt-4">
                  <p className="font-bold text-lg text-[#B5873B]">
                    {(item.unitPrice * item.quantity).toLocaleString("fr-MA", {
                      minimumFractionDigits: 2,
                    })}{" "}
                    MAD
                  </p>
                  <p className="text-[10px] text-[#6b6560]">
                    ({item.unitPrice.toLocaleString("fr-MA")} MAD l&apos;unité)
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:w-2/5">
        <div className="bg-[#F4F2EE] p-8 rounded-2xl sticky top-24">
          <h2 className="font-serif text-2xl mb-6">Récapitulatif & Commande</h2>

          <div className="flex justify-between items-center mb-6 pb-6 border-b border-[#E8E4DC]">
            <span className="text-sm uppercase tracking-widest font-bold">
              Total estimé
            </span>
            <span className="font-serif text-3xl font-bold text-[#B5873B]">
              {total.toLocaleString("fr-MA", { minimumFractionDigits: 2 })} MAD
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">
                Nom complet
              </label>
              <input
                required
                type="text"
                className="w-full bg-white border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50"
                value={formData.clientName}
                onChange={(e) =>
                  setFormData({ ...formData, clientName: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">
                  Téléphone
                </label>
                <input
                  required
                  type="tel"
                  className="w-full bg-white border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50"
                  value={formData.clientPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, clientPhone: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">
                  Ville
                </label>
                <input
                  required
                  type="text"
                  className="w-full bg-white border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50"
                  value={formData.clientCity}
                  onChange={(e) =>
                    setFormData({ ...formData, clientCity: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">
                Email
              </label>
              <input
                required
                type="email"
                className="w-full bg-white border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50"
                value={formData.clientEmail}
                onChange={(e) =>
                  setFormData({ ...formData, clientEmail: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">
                Adresse de livraison
              </label>
              <textarea
                required
                className="w-full bg-white border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50 min-h-[80px]"
                value={formData.clientAddress}
                onChange={(e) =>
                  setFormData({ ...formData, clientAddress: e.target.value })
                }
              ></textarea>
            </div>

            <p className="text-[10px] text-[#6b6560] my-4 leading-relaxed bg-white/50 p-3 rounded">
              En cliquant sur commander, votre demande sera enregistrée et vous
              serez redirigé vers WhatsApp pour finaliser avec notre équipe.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-[0.2em] text-[13px] hover:bg-[#B5873B] hover:text-white transition-all shadow-lg disabled:opacity-50"
            >
              {isSubmitting ? "Enregistrement..." : "Commander maintenant"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
