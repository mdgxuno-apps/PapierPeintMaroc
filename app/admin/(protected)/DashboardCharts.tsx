"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export function DashboardCharts({ data }: { data: any[] }) {
  const COLORS: Record<string, string> = {
    'PENDING': '#f59e0b', // amber
    'CONFIRMED': '#4f46e5', // indigo
    'PROCESSING': '#9333ea', // purple
    'SHIPPED': '#2563eb', // blue
    'DELIVERED': '#10b981', // emerald
    'CANCELLED': '#ef4444', // red
  };

  const getStatusName = (status: string) => {
    switch(status) {
      case 'DELIVERED': return 'Livré';
      case 'SHIPPED': return 'Expédié';
      case 'PROCESSING': return 'En préparation';
      case 'CONFIRMED': return 'Confirmé';
      case 'CANCELLED': return 'Annulé';
      case 'PENDING': default: return 'En attente';
    }
  };

  const formattedData = data.map(item => ({
    ...item,
    displayName: getStatusName(item.name)
  }));

  if (!data || data.length === 0) {
     return null;
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm h-full max-h-[420px] flex flex-col">
      <h3 className="font-serif text-xl mb-4 shrink-0">Répartition des Commandes par Statut</h3>
      <div className="w-full flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={formattedData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
              nameKey="displayName"
            >
              {formattedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#ccc'} />
              ))}
            </Pie>
            <Tooltip 
               formatter={(value: any) => [`${value} commande(s)`, 'Quantité']}
               contentStyle={{ borderRadius: '8px', border: '1px solid #E8E4DC', fontSize: '12px' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
