"use client";
import { useState } from 'react';
import { updateOrderStatus } from './actions';

import { OrderStatus } from '@prisma/client';

export function StatusDropdown({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const [loading, setLoading] = useState(false);
  
  const handleUpdate = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLoading(true);
    try {
      await updateOrderStatus(orderId, e.target.value as OrderStatus);
    } catch(err) {
      alert("Erreur lors de la mise à jour du statut.");
    } finally {
      setLoading(false);
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'DELIVERED': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'SHIPPED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'PROCESSING': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'CONFIRMED': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      case 'PENDING': default: return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <select 
      value={currentStatus}
      onChange={handleUpdate}
      disabled={loading}
      className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md outline-none border disabled:opacity-50 appearance-none cursor-pointer ${getStatusColor(currentStatus)}`}
    >
      <option value="PENDING">EN ATTENTE</option>
      <option value="CONFIRMED">CONFIRMÉ</option>
      <option value="PROCESSING">EN PRÉPARATION</option>
      <option value="SHIPPED">EXPÉDIÉ</option>
      <option value="DELIVERED">LIVRÉ</option>
      <option value="CANCELLED">ANNULÉ</option>
    </select>
  );
}

