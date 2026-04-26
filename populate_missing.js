const { Client } = require('pg');

async function main() {
  const url = process.env.DATABASE_URL.replace(':6543', ':5432');
  console.log("Connecting to", url);
  const client = new Client({ connectionString: url });
  await client.connect();

  try {
    await client.query(`
      UPDATE "Product"
      SET "articleNumber" = 'e95230',
          "originalTitle" = 'Explorer Map - Green',
          "shippingInfo" = 'Nous expédions votre colis sous 1 à 3 jours

Votre papier peint est emballé avec soin dans du papier de protection puis expédié sous 1 à 3 jours. Livraison gratuite. Quand votre papier peint est expédié, vous recevez une confirmation de livraison par e-mail.'
      WHERE "articleNumber" IS NULL OR "originalTitle" IS NULL OR "shippingInfo" IS NULL;
    `);
    console.log('Updated products data successfully');
  } catch (e) {
    console.log(e.message);
  }

  await client.end();
}
main().catch(console.error);
