const { Client } = require('pg');

async function main() {
  const url = process.env.DATABASE_URL.replace(':6543', ':5432');
  console.log("Connecting to", url);
  const client = new Client({ connectionString: url });
  await client.connect();

  try {
    await client.query('ALTER TABLE "Product" ADD COLUMN "articleNumber" TEXT;');
    console.log('Added articleNumber');
  } catch (e) {
    console.log(e.message);
  }
  
  try {
    await client.query('ALTER TABLE "Product" ADD COLUMN "originalTitle" TEXT;');
    console.log('Added originalTitle');
  } catch (e) {
    console.log(e.message);
  }

  try {
    await client.query('ALTER TABLE "Product" ADD COLUMN "shippingInfo" TEXT;');
    console.log('Added shippingInfo');
  } catch (e) {
    console.log(e.message);
  }

  await client.end();
}
main().catch(console.error);
