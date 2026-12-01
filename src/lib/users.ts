import "server-only";
import bcrypt from "bcryptjs";
import { db, ensureSchema } from "./db";

export type UserRow = { id: string; name: string; email: string; password_hash: string };

const normalise = (email: string) => email.trim().toLowerCase();

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  await ensureSchema();
  const rows = (await db()`SELECT id, name, email, password_hash FROM users WHERE email = ${normalise(email)} LIMIT 1`) as UserRow[];
  return rows[0] ?? null;
}

/** Creates an account. Returns null if the email is already registered. */
export async function createUser(name: string, email: string, password: string) {
  await ensureSchema();
  const hash = await bcrypt.hash(password, 12);
  const rows = (await db()`
    INSERT INTO users (name, email, password_hash)
    VALUES (${name.trim()}, ${normalise(email)}, ${hash})
    ON CONFLICT (email) DO NOTHING
    RETURNING id, name, email
  `) as { id: string; name: string; email: string }[];
  return rows[0] ?? null;
}

export async function checkPassword(user: UserRow, password: string) {
  return bcrypt.compare(password, user.password_hash);
}
