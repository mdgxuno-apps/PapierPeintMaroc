"use client"
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '@/app/actions/settingsActions';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    }
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget);
    try {
      await updateSettings(formData);
      alert("Paramètres sauvegardés avec succès !");
    } catch (e) {
      console.error(e);
      alert("Erreur lors de la sauvegarde.");
    }
    setSaving(false);
  }

  if (loading) return <div className="p-8">Chargement...</div>;

  return (
    <div>
      <Link href="/admin" className="text-sm font-medium text-[#6b6560] hover:text-[#1A1A1A] mb-4 inline-flex items-center gap-2">
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-3xl text-[#1A1A1A]">Paramètres</h1>
      </div>

      <div className="bg-white border border-[#E8E4DC] rounded-2xl shadow-sm p-8 max-w-3xl">
        <h2 className="font-serif text-xl mb-6 border-b border-[#E8E4DC] pb-4">Informations Générales</h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Nom de la boutique</label>
              <input type="text" name="storeName" defaultValue={settings?.storeName} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Email de contact</label>
              <input type="email" name="contactEmail" defaultValue={settings?.contactEmail} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Message de l'en-tête (Promotion)</label>
            <input type="text" name="promoMessage" defaultValue={settings?.promoMessage} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
          </div>

          <h2 className="font-serif text-xl border-b border-[#E8E4DC] pb-4 pt-6">Images Page d'Accueil</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Image Principale (Oasis)</label>
              <input type="file" name="heroImage1" accept="image/*" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-[10px] focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
              {settings?.heroImage1 && <img src={settings.heroImage1} alt="Preview 1" className="mt-2 h-20 object-cover rounded-md border" />}
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Image Secondaire 1 (Forêt)</label>
              <input type="file" name="heroImage2" accept="image/*" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-[10px] focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
              {settings?.heroImage2 && <img src={settings.heroImage2} alt="Preview 2" className="mt-2 h-20 object-cover rounded-md border" />}
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Image Secondaire 2 (Sable)</label>
              <input type="file" name="heroImage3" accept="image/*" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-[10px] focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
              {settings?.heroImage3 && <img src={settings.heroImage3} alt="Preview 3" className="mt-2 h-20 object-cover rounded-md border" />}
            </div>
          </div>

          <p className="text-xs text-amber-600 font-medium">Note: L'upload d'images lourdes (&gt; 1Mo) peut échouer. Veuillez optimiser vos images. Dimensions recommandées - Image Principale: 1200x800px, Images Secondaires: 300x300px.</p>

          <h2 className="font-serif text-xl border-b border-[#E8E4DC] pb-4 pt-6">Réseaux Sociaux</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Instagram</label>
              <input type="url" name="instagramUrl" defaultValue={settings?.instagramUrl || ""} placeholder="https://instagram.com/..." className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">WhatsApp</label>
              <input type="tel" name="whatsappNumber" placeholder="+212 ..." defaultValue={settings?.whatsappNumber} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#B5873B]/50" />
            </div>
          </div>

          <div className="pt-8">
            <button type="submit" disabled={saving} className="bg-[#1A1A1A] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-black transition-colors flex items-center gap-2">
              <Save size={16} />
              {saving ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
