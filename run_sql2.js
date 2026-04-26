const { Client } = require('pg');

async function main() {
  const url = process.env.DATABASE_URL.replace(':6543', ':5432');
  console.log("Connecting to", url);
  const client = new Client({ connectionString: url });
  await client.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Settings" (
        "id" TEXT NOT NULL DEFAULT 'default',
        "storeName" TEXT NOT NULL DEFAULT 'Les Maîtres du Peint',
        "contactEmail" TEXT NOT NULL DEFAULT 'contact@maitresdupeint.ma',
        "promoMessage" TEXT NOT NULL DEFAULT 'LIVRAISON GRATUITE PARTOUT AU MAROC - INSTALLATION INCLUSE SUR CASABLANCA',
        "instagramUrl" TEXT,
        "whatsappNumber" TEXT NOT NULL DEFAULT '+212 600 000 000',
        "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
      );
    `);
    console.log('Created Settings table');
  } catch (e) {
    console.log(e.message);
  }

  // Insert default row if not exists
  try {
    await client.query(`
      INSERT INTO "Settings" ("id", "storeName", "contactEmail", "promoMessage", "whatsappNumber", "updatedAt") 
      VALUES ('default', 'Les Maîtres du Peint', 'contact@maitresdupeint.ma', 'LIVRAISON GRATUITE PARTOUT AU MAROC - INSTALLATION INCLUSE SUR CASABLANCA', '+212 600 000 000', CURRENT_TIMESTAMP)
      ON CONFLICT ("id") DO NOTHING;
    `);
    console.log('Inserted default settings');
  } catch (e) {
    console.log(e.message);
  }

  await client.end();
}
main().catch(console.error);
