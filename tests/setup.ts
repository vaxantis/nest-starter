import { getTableName, is, sql } from "drizzle-orm";
import { PgTable } from "drizzle-orm/pg-core";
import { beforeEach } from "vitest";
import { getDb, schema } from "@/db";

// Set before anything connects, so tests can never touch a real database.
process.env.DATABASE_URL = "pglite:memory://";

const tables = Object.values(schema)
  .filter((value) => is(value, PgTable))
  .map((table) => sql.identifier(getTableName(table)));

beforeEach(async () => {
  const db = await getDb();
  await db.execute(sql`truncate table ${sql.join(tables, sql`, `)} cascade`);
});
