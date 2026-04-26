const { PrismaClient } = require('./node_modules/@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    await prisma.$executeRawUnsafe('ALTER TABLE "Product" ADD COLUMN "articleNumber" TEXT;');
    console.log('Added articleNumber');
  } catch (e) {
    console.log(e.message);
  }
  
  try {
    await prisma.$executeRawUnsafe('ALTER TABLE "Product" ADD COLUMN "originalTitle" TEXT;');
    console.log('Added originalTitle');
  } catch (e) {
    console.log(e.message);
  }

  try {
    await prisma.$executeRawUnsafe('ALTER TABLE "Product" ADD COLUMN "shippingInfo" TEXT;');
    console.log('Added shippingInfo');
  } catch (e) {
    console.log(e.message);
  }
}

main().finally(() => prisma.$disconnect());
