import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, ShoppingCart, Package, Settings, LogOut } from "lucide-react";
import { headers } from "next/headers";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const reqHeaders = await headers();
  const host = reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");
  const isSecure = reqHeaders.get("x-forwarded-proto") === "https";
  
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== 'ADMIN') {
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-[#F4F2EE] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A1A] text-white flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-800">
          <h2 className="font-serif italic text-xl text-[#E8C97A]">Les Maîtres du Peint</h2>
          <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">Administration</p>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium">
            <LayoutDashboard className="w-4 h-4 text-[#B5873B]" />
            Tableau de bord
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium">
            <ShoppingCart className="w-4 h-4 text-[#B5873B]" />
            Commandes
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium">
            <Package className="w-4 h-4 text-[#B5873B]" />
            Produits
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium">
            <Settings className="w-4 h-4 text-[#B5873B]" />
            Paramètres
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-800">
           <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-400 transition-colors text-sm font-medium">
            <LogOut className="w-4 h-4" />
            Déconnexion
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-[#E8E4DC] flex items-center justify-between px-8 shrink-0">
           <div className="md:hidden font-serif">Admin</div>
           <div className="ml-auto flex items-center gap-4">
             <span className="text-sm font-medium text-[#1A1A1A]">Admin</span>
             <div className="w-8 h-8 bg-[#1A1A1A] rounded-full text-[#E8C97A] flex items-center justify-center font-serif text-sm">
                A
             </div>
           </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
