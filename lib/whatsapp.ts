export interface WhatsAppOrderSummary {
  id: string;
  items: {
    productName: string;
    hauteur: number;
    largeur: number;
    totalPrice: number;
  }[];
  totalAmount: number;
  clientName: string;
  clientPhone: string;
  clientCity: string;
}

export function buildWhatsAppMessage(order: WhatsAppOrderSummary): string {
  const items = order.items.map(item =>
    `• ${item.productName} — ${item.hauteur}m × ${item.largeur}m = ${item.totalPrice.toFixed(2)} MAD`
  ).join('\n');

  return encodeURIComponent(`
Bonjour, j'aimerais confirmer ma commande #${order.id}:

${items}

Total: ${order.totalAmount.toFixed(2)} MAD

Nom: ${order.clientName}
Téléphone: ${order.clientPhone}
Ville: ${order.clientCity}
  `.trim());
}

export function getWhatsAppUrl(orderSummary: WhatsAppOrderSummary): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '212600000000';
  const message = buildWhatsAppMessage(orderSummary);
  return `https://wa.me/${phone}?text=${message}`;
}
