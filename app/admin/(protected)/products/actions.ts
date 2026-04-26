"use server";
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function createProduct(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const pricePerM2 = parseFloat(formData.get('pricePerM2') as string);
  const categoryId = formData.get('categoryId') as string;
  const image = formData.get('image') as string; 
  
  const articleNumber = formData.get('articleNumber') as string || null;
  const originalTitle = formData.get('originalTitle') as string || null;
  const shippingInfo = formData.get('shippingInfo') as string || null;

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  await prisma.product.create({
    data: {
      name,
      slug,
      description,
      pricePerM2,
      categoryId,
      articleNumber,
      originalTitle,
      shippingInfo,
      images: [image],
    }
  });

  revalidatePath('/admin/products');
  revalidatePath('/collections/tous');
  revalidatePath('/');
}

export async function updateProduct(id: string, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const pricePerM2 = parseFloat(formData.get('pricePerM2') as string);
  const categoryId = formData.get('categoryId') as string;
  const image = formData.get('image') as string; 
  const isActive = formData.get('isActive') === 'on';

  const articleNumber = formData.get('articleNumber') as string || null;
  const originalTitle = formData.get('originalTitle') as string || null;
  const shippingInfo = formData.get('shippingInfo') as string || null;

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  await prisma.product.update({
    where: { id },
    data: {
      name,
      slug,
      description,
      pricePerM2,
      categoryId,
      isActive,
      articleNumber,
      originalTitle,
      shippingInfo,
      ...(image ? { images: [image] } : {}), // only push image if provided
    }
  });

  revalidatePath('/admin/products');
  revalidatePath('/collections/tous');
  revalidatePath('/');
}

export async function deleteProduct(id: string) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    // try to delete associations first if we can
    await prisma.wishlistItem.deleteMany({ where: { productId: id } });
    
    // delete actual product 
    await prisma.product.delete({
      where: { id }
    });
  } catch (error) {
    // If it's connected to an Order, physical deletion will fail due to schema boundaries.
    // In that case we softly set it to inactive instead.
    await prisma.product.update({
      where: { id },
      data: { isActive: false }
    });
  }

  revalidatePath('/admin/products');
  revalidatePath('/collections/tous');
  revalidatePath('/');
}
