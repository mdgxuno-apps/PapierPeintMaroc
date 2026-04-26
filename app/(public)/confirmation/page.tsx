import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { orderId } = await searchParams;
  
  if (!orderId || typeof orderId !== 'string') {
    return notFound();
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } } }
  });

  if (!order) {
    return notFound();
  }

  const whatsappUrl = getWhatsAppUrl({
    id: order.id,
    items: order.items.map((i) => ({
      productName: i.product.name,
      hauteur: i.hauteur,
      largeur: i.largeur,
      totalPrice: i.totalPrice
    })),
    totalAmount: order.totalAmount,
    clientName: order.clientName,
    clientPhone: order.clientPhone,
    clientCity: order.clientCity,
  });

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <div className="w-20 h-20 bg-[#E8E4DC] text-[#B5873B] rounded-full flex items-center justify-center mx-auto mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h1 className="font-serif text-4xl mb-4 text-[#1A1A1A]">Merci pour votre commande !</h1>
      <p className="text-[#6b6560] mb-8">
        Votre commande <strong className="text-[#1A1A1A]">#{order.id.slice(-6).toUpperCase()}</strong> a bien été enregistrée.
        Nous avons hâte de créer ce panoramique pour vous.
      </p>

      <div className="bg-white border border-[#E8E4DC] p-8 rounded-2xl mb-8 text-left shadow-sm">
        <h2 className="font-serif text-xl mb-4 border-b border-[#E8E4DC] pb-4">Prochaine étape</h2>
        <p className="text-sm text-[#6b6560] mb-6 leading-relaxed">
          Pour finaliser votre commande et programmer l'installation, merci de valider votre réservation avec notre équipe via WhatsApp.
        </p>

        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white rounded-xl font-bold tracking-wider text-sm shadow-lg hover:bg-[#20bd5a] transition-all"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
             <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.002 21.567c-1.606 0-3.173-.41-4.573-1.185l-3.236.848.868-3.155c-.86-1.455-1.312-3.14-1.312-4.858 0-5.268 4.286-9.554 9.553-9.554 5.266 0 9.551 4.286 9.551 9.554 0 5.267-4.285 9.553-9.551 9.553z" />
          </svg>
          Confirmer sur WhatsApp
        </a>
      </div>

      <Link href="/collections/tous" className="text-xs uppercase tracking-widest font-bold text-[#6b6560] hover:text-[#B5873B] transition-colors">
        ← Retourner à la boutique
      </Link>
    </div>
  );
}
