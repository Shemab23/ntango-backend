import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getEnv } from "./env";

let pool: Pool | null = null;

export const databaseUrl =
  getEnv().PUBLIC_ENV == "test"
    ? getEnv().DATABASE_URL_TEST
    : getEnv().DATABASE_URL;

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: databaseUrl });
  }
  return pool;
}

export function getDb() {
  return drizzle(getPool());
}

export async function closeDb(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
