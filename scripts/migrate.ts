/**
 * Runs the migrations in db/migrations against DATABASE_URL.
 * Vercel runs this before every build, through the vercel-build script.
 */
import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { migrate } from "drizzle-orm/neon-serverless/migrator";
import { getDb } from "../db";

async function main() {
  const url = process.env.DATABASE_URL?.trim();

  if (!url && process.env.VERCEL) {
    throw new Error("DATABASE_URL is not set. Add it in Vercel under Settings, Environment Variables, then redeploy.");
  }
  if (!url || url.startsWith("pglite:")) {
    await getDb(); // the embedded database migrates itself when it opens
    console.log("The local database is up to date.");
    return;
  }

  const pool = new Pool({ connectionString: url });
  try {
    await migrate(drizzle({ client: pool }), { migrationsFolder: "db/migrations" });
    console.log("The database is up to date.");
  } finally {
    await pool.end();
  }
}

main().then(
  () => process.exit(0),
  (error) => {
    console.error("Migration failed:", error);
    process.exit(1);
  }
);
