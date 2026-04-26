import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { getSettings } from '@/app/actions/settingsActions';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1A1A1A] font-sans">
      <Navbar settings={settings} />
      <div className="flex-1">
        {children}
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
