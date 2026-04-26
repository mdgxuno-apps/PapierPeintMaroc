import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await prisma.product.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } })
  const categories = await prisma.category.findMany({ select: { slug: true } })

  return [
    { url: 'https://maitresdupeint.ma', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://maitresdupeint.ma/collections/tous', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    ...categories.map(c => ({ url: `https://maitresdupeint.ma/collections/${c.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...products.map(p => ({ url: `https://maitresdupeint.ma/produits/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: 'https://maitresdupeint.ma/contact', priority: 0.6 },
    { url: 'https://maitresdupeint.ma/a-propos', priority: 0.5 },
  ]
}
