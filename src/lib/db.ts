import { neon } from "@neondatabase/serverless";

/**
 * Postgres client (Vercel Postgres / Neon). The connection string comes from
 * DATABASE_URL, which the Vercel Postgres integration sets automatically.
 */
const url = process.env.DATABASE_URL ?? process.env.POSTGRES_URL;

export const sql = url ? neon(url) : null;

export function db() {
  if (!sql) throw new Error("Database is not configured. Set DATABASE_URL in Vercel.");
  return sql;
}

let schemaReady: Promise<void> | null = null;

/** Creates the tables on first use. Idempotent, so it is safe to run on every cold start. */
export function ensureSchema() {
  schemaReady ??= (async () => {
    const client = db();
    await client`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;
  })().catch((err) => {
    schemaReady = null;
    throw err;
  });
  return schemaReady;
}
