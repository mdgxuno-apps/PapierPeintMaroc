"use client";
import { useState } from 'react';
import { createProduct } from './actions';

export function AddProductModal({ 
  onClose,
  categories
}: { 
  onClose: () => void,
  categories: { id: string, name: string }[]
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const imageFile = formData.get('imageFile') as File;
      
      let imageUrl = 'https://picsum.photos/seed/' + Math.random() + '/1200/800'; // Fallback
      if (imageFile && imageFile.size > 0) {
        try {
          // Convert image to Base64 to store directly without external service
          imageUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(imageFile);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
          });
        } catch(err) {
           console.error("Failed to read image file", err);
        }
      }
      formData.set('image', imageUrl);

      await createProduct(formData);
      onClose();
    } catch (err) {
      alert("Erreur lors de la création");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E4DC] flex justify-between items-center">
          <h2 className="font-serif text-xl">Nouveau Produit</h2>
          <button onClick={onClose} className="text-[#6b6560] hover:text-[#1A1A1A]">✕</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Nom du produit</label>
              <input name="name" required className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Catégorie</label>
              <select name="categoryId" required className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm">
                 {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Description</label>
            <textarea name="description" required rows={3} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm"></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Prix par m² (MAD)</label>
              <input type="number" name="pricePerM2" required min="1" step="0.1" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Numéro d'article</label>
              <input name="articleNumber" placeholder="Ex: e95230" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Titre original</label>
                <input name="originalTitle" placeholder="Ex: Explorer Map - Green" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
             </div>
             <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Image</label>
                <input type="file" name="imageFile" accept="image/*" className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#E8E4DC] file:text-[#1A1A1A] hover:file:bg-[#d5cfc4]" />
             </div>
          </div>

          <div>
             <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Livraison et expédition</label>
             <textarea name="shippingInfo" rows={4} defaultValue="Nous expédions votre colis sous 1 à 3 jours&#10;&#10;Votre papier peint est emballé avec soin dans du papier de protection puis expédié sous 1 à 3 jours. Livraison gratuite. Quand votre papier peint est expédié, vous recevez une confirmation de livraison par e-mail." className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm"></textarea>
          </div>
          
          <div className="pt-4 flex justify-end gap-3 border-t border-[#E8E4DC] mt-6">
             <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium hover:bg-[#FAFAF8] rounded-lg">Annuler</button>
             <button type="submit" disabled={loading} className="bg-[#1A1A1A] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-black disabled:opacity-50">
               {loading ? 'Création...' : 'Créer le produit'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
