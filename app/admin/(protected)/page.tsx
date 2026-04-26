import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { DashboardCharts } from "./DashboardCharts";

export default async function AdminDashboard() {
  const [
    totalOrders,
    activeProducts,
    latestOrders,
    statusCounts,
    topProductsData,
    revenueLivreAgg,
    revenueValideAgg,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.groupBy({
      by: ["status"],
      _count: {
        id: true,
      },
    }),
    prisma.orderItem.groupBy({
      by: ["productId"],
      _sum: {
        quantity: true,
      },
      orderBy: {
        _sum: {
          quantity: "desc",
        },
      },
      take: 4,
    }),
    prisma.order.aggregate({
      where: { status: "DELIVERED" },
      _sum: { totalAmount: true },
    }),
    prisma.order.aggregate({
      where: {
        status: {
          in: ["CONFIRMED", "PROCESSING", "SHIPPED"],
        },
      },
      _sum: { totalAmount: true },
    }),
  ]);

  const revenueLivre = revenueLivreAgg._sum.totalAmount || 0;
  const revenueValide = revenueValideAgg._sum.totalAmount || 0;

  // Prepare data for the BI chart
  const orderStats = statusCounts.map((item) => ({
    name: item.status,
    value: item._count.id,
  }));

  // Fetch full product details for top products
  const topProducts = await prisma.product.findMany({
    where: {
      id: {
        in: topProductsData.map((t) => t.productId),
      },
    },
    select: {
      id: true,
      name: true,
      images: true,
      pricePerM2: true,
    },
  });

  const topProductsWithSales = topProductsData
    .map((tp) => ({
      ...topProducts.find((p) => p.id === tp.productId),
      salesCount: tp._sum.quantity || 0,
    }))
    .filter((p) => p.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "SHIPPED":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "PROCESSING":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "CONFIRMED":
        return "bg-indigo-100 text-indigo-800 border-indigo-200";
      case "CANCELLED":
        return "bg-red-100 text-red-800 border-red-200";
      case "PENDING":
      default:
        return "bg-amber-100 text-amber-800 border-amber-200";
    }
  };

  const getStatusName = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return "Livré";
      case "SHIPPED":
        return "Expédié";
      case "PROCESSING":
        return "En préparation";
      case "CONFIRMED":
        return "Confirmé";
      case "CANCELLED":
        return "Annulé";
      case "PENDING":
      default:
        return "En attente";
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[#1A1A1A]">
            Tableau de bord BI
          </h1>
          <p className="text-sm text-[#6b6560] mt-1">
            Aperçu des performances de votre boutique
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">
            Chiffre d&apos;affaires (Livré)
          </p>
          <p className="font-serif text-2xl lg:text-3xl text-[#1A1A1A]">
            {revenueLivre.toLocaleString("fr-MA", { minimumFractionDigits: 0 })}{" "}
            MAD
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">
            Chiffre d&apos;affaires (Validé)
          </p>
          <p className="font-serif text-2xl lg:text-3xl text-[#1A1A1A]">
            {revenueValide.toLocaleString("fr-MA", {
              minimumFractionDigits: 0,
            })}{" "}
            MAD
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">
            Commandes Totales
          </p>
          <p className="font-serif text-2xl lg:text-3xl text-[#1A1A1A]">
            {totalOrders}
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
              <line x1="7" y1="7" x2="7.01" y2="7"></line>
            </svg>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">
            Produits Actifs
          </p>
          <p className="font-serif text-2xl lg:text-3xl text-[#1A1A1A]">
            {activeProducts}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <DashboardCharts data={orderStats} />
        </div>

        <div className="bg-white border border-[#E8E4DC] rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-[#E8E4DC]">
            <h2 className="font-serif text-xl">Top Produits</h2>
            <p className="text-xs text-[#6b6560] mt-1">
              Produits les plus vendus
            </p>
          </div>
          <div className="p-6 flex-1 flex flex-col gap-4">
            {topProductsWithSales.length > 0 ? (
              topProductsWithSales.map((product) => (
                <div key={product.id} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-[#F4F2EE] relative overflow-hidden shrink-0">
                    {product.images && product.images[0] && (
                      <Image
                        src={product.images[0] as string}
                        alt={product.name as string}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-[#1A1A1A] truncate">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#6b6560]">
                      {product.pricePerM2} MAD / m²
                    </p>
                  </div>
                  <div className="bg-[#FAFAF8] px-3 py-1 rounded text-xs font-bold border border-[#E8E4DC]">
                    {product.salesCount} vendus
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6b6560] italic text-center py-8">
                Pas encore de données de vente
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E8E4DC] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E8E4DC] flex justify-between items-center">
          <h2 className="font-serif text-xl">Dernières commandes</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-[#B5873B] hover:underline"
          >
            Voir tout
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] uppercase tracking-widest text-[#6b6560] bg-[#FAFAF8]">
              <tr>
                <th className="px-6 py-4 font-bold">ID Commande</th>
                <th className="px-6 py-4 font-bold">Client</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold">Montant</th>
                <th className="px-6 py-4 font-bold">Statut</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#E8E4DC] last:border-0 hover:bg-[#FAFAF8] transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-[#1A1A1A]">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="hover:text-[#B5873B]"
                    >
                      #{order.id.slice(-6).toUpperCase()}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-[#1A1A1A]">
                      {order.clientName}
                    </div>
                    <div className="text-xs text-[#6b6560]">
                      {order.clientCity}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {new Date(order.createdAt).toLocaleDateString("fr-MA")}
                  </td>
                  <td className="px-6 py-4 font-medium text-[#B5873B]">
                    {order.totalAmount.toLocaleString("fr-MA")} MAD
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider inline-block border ${getStatusColor(order.status)}`}
                    >
                      {getStatusName(order.status).toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
              {latestOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-[#6b6560] italic"
                  >
                    Aucune commande pour le moment
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
