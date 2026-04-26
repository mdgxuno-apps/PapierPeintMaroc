"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { OrderStatus } from '@prisma/client';

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  await prisma.order.update({
    where: { id },
    data: { status }
  });

  revalidatePath('/admin/orders');
  revalidatePath('/compte');
}
