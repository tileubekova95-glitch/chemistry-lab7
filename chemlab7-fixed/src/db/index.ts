import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

export const databaseConfigured = Boolean(databaseUrl);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

const configuredDb = drizzle(pool);
export const db = new Proxy(configuredDb, {
  get(target, property, receiver) {
    if (!databaseConfigured) throw new Error("DATABASE_URL is not configured; local mode is active");
    return Reflect.get(target, property, receiver);
  },
});
