"use client";
import { useState } from "react";

export function LeadCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Here you would typically send the data to your API or newsletter service
    }
  };

  return (
    <section className="bg-[#B5873B] text-white py-16 md:py-24 relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-serif text-3xl md:text-4xl mb-4">Envie d&apos;inspiration ?</h2>
        <p className="text-white/90 mb-8 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          Inscrivez-vous à notre newsletter et recevez -10% sur votre première commande de papier peint panoramique sur mesure.
        </p>
        
        {submitted ? (
          <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-xl inline-block">
            <h3 className="font-serif text-xl mb-2 text-white">Merci !</h3>
            <p className="text-white/80 text-sm">Votre code promo a été envoyé à {email}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto gap-2">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail" 
              required
              className="px-6 py-4 rounded-xl text-black bg-white placeholder:text-gray-500 border-2 border-transparent focus:border-[#1A1A1A] focus:outline-none flex-1 w-full"
            />
            <button 
              type="submit"
              className="bg-[#1A1A1A] hover:bg-black text-[#E8C97A] px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors whitespace-nowrap"
            >
              C&apos;est parti
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
