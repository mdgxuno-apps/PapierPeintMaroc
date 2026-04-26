import { prisma } from '@/lib/prisma';
import { StatusDropdown } from './StatusDropdown';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } }
  });

  return (
    <div>
      <Link href="/admin" className="text-sm font-medium text-[#6b6560] hover:text-[#1A1A1A] mb-4 inline-flex items-center gap-2">
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>
      
      <h1 className="font-serif text-3xl text-[#1A1A1A] mb-8">Toutes les commandes</h1>
      
      <div className="bg-white border border-[#E8E4DC] rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] uppercase tracking-widest text-[#6b6560] bg-[#FAFAF8]">
              <tr>
                <th className="px-6 py-4 font-bold">Détails</th>
                <th className="px-6 py-4 font-bold">Client</th>
                <th className="px-6 py-4 font-bold">Contact</th>
                <th className="px-6 py-4 font-bold">Produits</th>
                <th className="px-6 py-4 font-bold">Montant</th>
                <th className="px-6 py-4 font-bold">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC]">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAFAF8] align-top">
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#1A1A1A]">#{order.id.slice(-6).toUpperCase()}</p>
                    <p className="text-[11px] text-[#6b6560] mt-1">{new Date(order.createdAt).toLocaleDateString('fr-MA', { hour: '2-digit', minute: '2-digit' })}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium">{order.clientName}</p>
                    <p className="text-[11px] text-[#6b6560] mt-1">{order.clientCity}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p>{order.clientPhone}</p>
                    <p className="text-[11px] text-[#6b6560] mt-1">{order.clientEmail}</p>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <ul className="space-y-2">
                       {order.items.map(item => (
                         <li key={item.id} className="text-xs">
                           <span className="font-medium mr-1">{item.quantity}x {item.product.name}</span>
                           <br />
                           <span className="text-[#6b6560] text-[10px] bg-[#E8E4DC]/50 px-1 rounded">{item.hauteur}m × {item.largeur}m</span>
                         </li>
                       ))}
                    </ul>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#B5873B]">
                    {order.totalAmount.toLocaleString('fr-MA')} MAD
                  </td>
                  <td className="px-6 py-4">
                    <StatusDropdown orderId={order.id} currentStatus={order.status} />
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#6b6560] italic">Aucune commande pour le moment</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
