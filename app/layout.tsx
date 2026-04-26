import type {Metadata} from 'next';
import './globals.css';
import { Geist, Playfair_Display, DM_Sans } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Les Maîtres du Peint | Papier Peint Panoramique Maroc",
    template: "%s | Les Maîtres du Peint"
  },
  description: "Papier peint panoramique sur mesure au Maroc. Livraison gratuite partout au Maroc. Installation incluse sur Casablanca et Rabat. Plus de 500 modèles.",
  keywords: ["papier peint maroc", "papier peint panoramique", "papier peint casablanca", "papier peint sur mesure", "décoration murale maroc"],
  openGraph: {
    siteName: "Les Maîtres du Peint",
    locale: "fr_MA",
    type: "website",
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className={cn("font-sans", geist.variable, playfair.variable, dmSans.variable)}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
