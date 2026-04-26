const { Client } = require('pg');

async function main() {
  const url = process.env.DATABASE_URL.replace(':6543', ':5432');
  console.log("Connecting to", url);
  const client = new Client({ connectionString: url });
  await client.connect();

  try {
    await client.query(`
      ALTER TABLE "Settings"
      ADD COLUMN IF NOT EXISTS "heroImage1" TEXT,
      ADD COLUMN IF NOT EXISTS "heroImage2" TEXT,
      ADD COLUMN IF NOT EXISTS "heroImage3" TEXT;
    `);
    console.log('Altered Settings table');
  } catch (e) {
    console.log(e.message);
  }

  await client.end();
}
main().catch(console.error);
