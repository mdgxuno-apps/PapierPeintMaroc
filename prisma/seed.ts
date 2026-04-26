import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting seed...');

  // 1. Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@maitresdupeint.ma' },
    update: {},
    create: {
      email: 'admin@maitresdupeint.ma',
      name: 'Admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created:', admin.email);

  // 2. Create Categories
  const categoriesData = [
    { name: 'Tropical', slug: 'tropical', description: 'Plongez dans un univers exotique' },
    { name: 'Abstrait', slug: 'abstrait', description: 'Des formes et couleurs pour éveiller vos sens' },
    { name: 'Floral', slug: 'floral', description: 'La délicatesse de la nature sur vos murs' },
    { name: 'Marbre', slug: 'marbre', description: 'Élégance intemporelle et minérale' },
    { name: 'Design', slug: 'design', description: 'Lignes modernes et épurées' },
  ];

  const categories = await Promise.all(
    categoriesData.map((cat) =>
      prisma.category.upsert({
        where: { slug: cat.slug },
        update: cat,
        create: cat,
      })
    )
  );
  console.log(`Created ${categories.length} categories.`);

  // 3. Create Sample Products
  const productsData = [
    {
      name: 'Oasis de Marrakech',
      slug: 'oasis-de-marrakech',
      description: 'Aquarelle sur papier intissé premium. Inspiré des magnifiques jardins de Marrakech.',
      images: ['https://picsum.photos/seed/oasis/1200/800'],
      categoryId: categories.find(c => c.slug === 'tropical')!.id,
      pricePerM2: 280,
      isFeatured: true,
      tags: ['Aquarelle', 'Oasis', 'Vert', 'Jardin'],
    },
    {
      name: 'Forêt Tropicale',
      slug: 'foret-tropicale',
      description: 'Une végétation luxuriante qui apporte de la profondeur à votre pièce.',
      images: ['https://picsum.photos/seed/foret/1200/800'],
      categoryId: categories.find(c => c.slug === 'tropical')!.id,
      pricePerM2: 320,
      tags: ['Feuilles', 'Nature', 'Sombre'],
    },
    {
      name: 'Courbes de Sable',
      slug: 'courbes-de-sable',
      description: 'Des lignes douces et abstraites rappelant les dunes du Sahara.',
      images: ['https://picsum.photos/seed/sable/1200/800'],
      categoryId: categories.find(c => c.slug === 'abstrait')!.id,
      pricePerM2: 250,
      isFeatured: true,
      tags: ['Beige', 'Dunes', 'Minimaliste'],
    },
    {
      name: 'Pivoines Royales',
      slug: 'pivoines-royales',
      description: 'Grandes fleurs douces et romantiques.',
      images: ['https://picsum.photos/seed/pivoines/1200/800'],
      categoryId: categories.find(c => c.slug === 'floral')!.id,
      pricePerM2: 290,
      tags: ['Rose', 'Fleurs', 'Romantique'],
    },
    {
      name: 'Marbre Casablanca',
      slug: 'marbre-casablanca',
      description: 'Imitation parfaite d\'un marbre clair aux veines dorées.',
      images: ['https://picsum.photos/seed/marbre-casa/1200/800'],
      categoryId: categories.find(c => c.slug === 'marbre')!.id,
      pricePerM2: 350,
      isFeatured: true,
      tags: ['Marbre', 'Or', 'Luxe'],
    },
    {
      name: 'Géométrie Urbaine',
      slug: 'geometrie-urbaine',
      description: 'Formes graphiques pour un intérieur très contemporain.',
      images: ['https://picsum.photos/seed/geometrie/1200/800'],
      categoryId: categories.find(c => c.slug === 'design')!.id,
      pricePerM2: 180,
      tags: ['Graphique', 'Gris', 'Moderne'],
    },
    {
      name: 'Jungle Antique',
      slug: 'jungle-antique',
      description: 'Gravure ancienne recolorisée représentant une forêt dense.',
      images: ['https://picsum.photos/seed/jungle/1200/800'],
      categoryId: categories.find(c => c.slug === 'tropical')!.id,
      pricePerM2: 310,
      tags: ['Vintage', 'Gravure', 'Feuilles'],
    },
    {
      name: 'Taches d\'Encre',
      slug: 'taches-encre',
      description: 'Motif audacieux fait à l\'encre de Chine.',
      images: ['https://picsum.photos/seed/encre/1200/800'],
      categoryId: categories.find(c => c.slug === 'abstrait')!.id,
      pricePerM2: 240,
      tags: ['Noir et Blanc', 'Encre', 'Art'],
    },
    {
      name: 'Roses Anciennes',
      slug: 'roses-anciennes',
      description: 'Un classique revisité avec des couleurs profondes.',
      images: ['https://picsum.photos/seed/roses/1200/800'],
      categoryId: categories.find(c => c.slug === 'floral')!.id,
      pricePerM2: 275,
      tags: ['Roses', 'Classique', 'Rouge'],
    },
    {
      name: 'Marbre Noir Atlas',
      slug: 'marbre-noir-atlas',
      description: 'Élégance sombre et mystérieuse.',
      images: ['https://picsum.photos/seed/marbre-noir/1200/800'],
      categoryId: categories.find(c => c.slug === 'marbre')!.id,
      pricePerM2: 340,
      tags: ['Noir', 'Marbre', 'Élégant'],
    }
  ];

  for (const prod of productsData) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod,
    });
  }
  console.log(`Created ${productsData.length} products.`);

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
