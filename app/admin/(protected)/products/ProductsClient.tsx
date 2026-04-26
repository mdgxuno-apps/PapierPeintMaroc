"use client";

import { useState } from 'react';
import { AddProductModal } from './AddProductModal';
import { EditProductModal } from './EditProductModal';
import { deleteProduct } from './actions';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';

interface ProductClientProps {
  products: any[];
  categories: any[];
}

export function ProductsClient({ products, categories }: ProductClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${name}" ?`)) {
      await deleteProduct(id);
    }
  };

  return (
    <>
      <Link href="/admin" className="text-sm font-medium text-[#6b6560] hover:text-[#1A1A1A] mb-4 inline-flex items-center gap-2">
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-3xl text-[#1A1A1A]">Produits</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1A1A1A] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors"
        >
          + Nouveau Produit
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-sm group flex flex-col h-full relative">
            <div className="absolute top-2 right-2 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
               <button onClick={() => setEditingProduct(product)} className="p-2 bg-white rounded-full shadow hover:text-[#B5873B]">
                 <Edit2 size={14} />
               </button>
               <button onClick={() => handleDelete(product.id, product.name)} className="p-2 bg-white rounded-full shadow hover:text-red-500">
                 <Trash2 size={14} />
               </button>
            </div>
            
            <div className="relative aspect-square bg-[#F4F2EE] shrink-0">
              {product.images?.[0] && (
                <Image src={product.images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              )}
              {!product.isActive && (
                <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-black text-white px-2 py-1 text-xs font-bold uppercase rounded tracking-wider">Inactif</span>
                </div>
              )}
            </div>
            
            <div className="p-4 flex flex-col flex-1">
              <p className="text-[10px] text-[#6b6560] uppercase tracking-widest mb-1">{product.category?.name}</p>
              <h3 className="font-serif text-lg font-medium text-[#1A1A1A] line-clamp-1 mb-2">{product.name}</h3>
              
              <div className="flex justify-between items-center mt-auto">
                <span className="font-bold text-[#B5873B] text-sm">{product.pricePerM2} MAD <span className="text-[10px] font-normal text-[#6b6560]">/ m²</span></span>
                <span className="text-[10px] text-[#6b6560] italic">Ref: {product.slug.slice(0, 8)}</span>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && (
           <div className="col-span-full py-12 text-center text-[#6b6560]">Aucun produit trouvé.</div>
        )}
      </div>

      {isModalOpen && (
        <AddProductModal onClose={() => setIsModalOpen(false)} categories={categories} />
      )}
      
      {editingProduct && (
        <EditProductModal product={editingProduct} onClose={() => setEditingProduct(null)} categories={categories} />
      )}
    </>
  );
}
