import React from 'react';

export function TrustLogos() {
  const logos = [
    { name: "Waldorf Astoria Hotels & Resorts", style: "font-serif tracking-widest text-xl md:text-2xl" },
    { name: "Sofitel Luxury Hotels", style: "font-serif italic tracking-wider text-xl md:text-2xl" },
    { name: "MHILLS International", style: "font-sans uppercase tracking-[0.2em] text-xs md:text-sm font-bold" },
    { name: "Jacob Delafon Paris", style: "font-serif italic text-2xl md:text-3xl" },
    { name: "HK Kenzi Hotels Group", style: "font-sans font-medium tracking-widest uppercase text-xs md:text-sm" },
    { name: "Casa Fashion Show", style: "font-serif tracking-[0.3em] uppercase text-xs md:text-sm" },
    { name: "Hôtel & Ryads Barrière Le Naoura", style: "font-serif text-lg md:text-xl leading-tight" },
    { name: "Africa50", style: "font-sans font-black text-2xl md:text-3xl tracking-tighter" },
    { name: "CMS Construction", style: "font-sans font-bold tracking-wider uppercase text-xs md:text-sm" },
  ];

  return (
    <section className="bg-[#0a0a0a] py-[80px] overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 mb-16 relative z-10">
        <div className="text-center">
          <h2 className="font-serif text-white text-3xl md:text-[42px] uppercase tracking-[0.1em] mb-6 font-light">
            Ils nous font confiance
          </h2>
          <div className="h-[1px] w-[120px] bg-white opacity-50 mx-auto"></div>
        </div>
      </div>

      <div className="relative w-full py-8 group">
        {/* Soft fading edges for the marquee */}
        <div className="absolute inset-y-0 left-0 w-[15%] md:w-1/4 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-[15%] md:w-1/4 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap w-max hover:[animation-play-state:paused]">
            {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center px-12 md:px-20"
              >
                <span className={`text-white/40 hover:text-white transition-opacity duration-300 cursor-pointer ${logo.style}`}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); } /* With 4 duplicated groups, translate by 1/4th */
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}} />
    </section>
  );
}
