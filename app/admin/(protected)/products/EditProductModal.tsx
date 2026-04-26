"use client";
import { useState } from 'react';
import { updateProduct } from './actions';

export function EditProductModal({ 
  onClose,
  product,
  categories
}: { 
  onClose: () => void,
  product: any,
  categories: { id: string, name: string }[]
}) {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      if (imageFile) {
        try {
          // Convert image to Base64 to store directly without external service
          const imageUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(imageFile);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
          });
          formData.append('image', imageUrl);
        } catch(e) {
             // Fallback
             formData.append('image', 'https://picsum.photos/seed/' + Math.random() + '/1200/800');
        }
      }

      await updateProduct(product.id, formData);
      onClose();
    } catch (err) {
      alert("Erreur lors de la mise à jour");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E8E4DC] flex justify-between items-center">
          <h2 className="font-serif text-xl">Modifier: {product.name}</h2>
          <button onClick={onClose} className="text-[#6b6560] hover:text-[#1A1A1A]">✕</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Nom du produit</label>
              <input name="name" defaultValue={product.name} required className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Catégorie</label>
              <select name="categoryId" defaultValue={product.categoryId} required className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm">
                 {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Description</label>
            <textarea name="description" defaultValue={product.description} required rows={3} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm"></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Prix par m² (MAD)</label>
               <input type="number" name="pricePerM2" defaultValue={product.pricePerM2} required min="1" step="0.1" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Numéro d'article</label>
              <input name="articleNumber" defaultValue={product.articleNumber} placeholder="Ex: e95230" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Titre original</label>
                <input name="originalTitle" defaultValue={product.originalTitle} placeholder="Ex: Explorer Map - Green" className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm" />
             </div>
             <div className="flex items-center pt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="isActive" defaultChecked={product.isActive} className="w-4 h-4 text-[#B5873B] rounded" />
                  <span className="text-sm font-medium">Produit Actif (Visible)</span>
                </label>
             </div>
          </div>

          <div>
             <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Livraison et expédition</label>
             <textarea name="shippingInfo" defaultValue={product.shippingInfo || "Nous expédions votre colis sous 1 à 3 jours\n\nVotre papier peint est emballé avec soin dans du papier de protection puis expédié sous 1 à 3 jours. Livraison gratuite. Quand votre papier peint est expédié, vous recevez une confirmation de livraison par e-mail."} rows={4} className="w-full bg-[#FAFAF8] border border-[#E8E4DC] rounded-lg px-3 py-2 text-sm"></textarea>
          </div>

          <div>
             <label className="block text-[11px] uppercase tracking-widest font-bold mb-2">Nouvelle Image (Optionnel)</label>
             <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] || null)} className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#E8E4DC] file:text-[#1A1A1A] hover:file:bg-[#d5cfc4]" />
             <p className="text-[10px] text-[#6b6560] mt-1 italic">Laissez vide pour conserver l'image actuelle.</p>
          </div>
          
          <div className="pt-4 flex justify-end gap-3 border-t border-[#E8E4DC] mt-6">
             <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium hover:bg-[#FAFAF8] rounded-lg">Annuler</button>
             <button type="submit" disabled={loading} className="bg-[#1A1A1A] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-black disabled:opacity-50">
               {loading ? 'Mise à jour...' : 'Sauvegarder'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
}
