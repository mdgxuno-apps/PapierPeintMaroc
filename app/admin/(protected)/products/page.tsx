import { prisma } from '@/lib/prisma';
import { ProductsClient } from './ProductsClient';

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
    include: { category: true }
  });

  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' }
  });

  return (
    <div>
      <ProductsClient products={products} categories={categories} />
    </div>
  );
}
