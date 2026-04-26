import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, clientName, clientEmail, clientPhone, clientCity, clientAddress, totalAmount } = body;

    const order = await prisma.order.create({
      data: {
        clientName,
        clientEmail,
        clientPhone,
        clientCity,
        clientAddress,
        totalAmount,
        status: 'PENDING',
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            hauteur: item.hauteur,
            largeur: item.largeur,
            surface: item.surface,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
            quantity: item.quantity,
          }))
        }
      },
      include: { items: { include: { product: true } } }
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
