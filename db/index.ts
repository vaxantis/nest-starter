import "server-only";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

export { schema };
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

// One connection per process. It lives on globalThis because Next.js can load
// this module twice in development, and two embedded databases on the same
// folder would damage each other's files.
const holder = globalThis as typeof globalThis & { __starterDb?: Promise<Database> };

/**
 * The database, chosen by DATABASE_URL:
 *
 *  - postgres://...        Postgres, through Neon's serverless driver
 *  - pglite:<folder>       embedded Postgres in that folder
 *  - pglite:memory://      embedded Postgres in memory (tests and builds)
 *  - empty, development    embedded Postgres in .data/pglite
 *  - empty, production     an error
 */
export function getDb(): Promise<Database> {
  holder.__starterDb ??= connect().catch((error) => {
    // Forget the failed attempt, so the next call tries again.
    holder.__starterDb = undefined;
    throw error;
  });
  return holder.__starterDb;
}

async function connect(): Promise<Database> {
  const url = process.env.DATABASE_URL?.trim();

  if (url && !url.startsWith("pglite:")) return connectNeon(url);
  if (!url && process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is not set. Add your Postgres connection string to the environment variables.");
  }
  return connectPglite(url?.slice("pglite:".length) || ".data/pglite");
}

async function connectNeon(connectionString: string): Promise<Database> {
  const { Pool } = await import("@neondatabase/serverless");
  const { drizzle } = await import("drizzle-orm/neon-serverless");
  return drizzle({ client: new Pool({ connectionString }), schema });
}

async function connectPglite(location: string): Promise<Database> {
  // The variable module name keeps the embedded engine out of production bundles.
  const moduleName = "@electric-sql/pglite";
  const { PGlite } = (await import(
    /* webpackIgnore: true */ moduleName
  )) as typeof import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");

  const inMemory = location.startsWith("memory://");
  if (!inMemory) await mkdir(path.dirname(location), { recursive: true });

  const db = drizzle({ client: new PGlite(location), schema });
  await migrate(db, { migrationsFolder: "db/migrations" });
  return db;
}
