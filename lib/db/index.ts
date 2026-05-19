import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";
import path from "path";
import fs from "fs";

// ─────────────────────────────────────────
//  Singleton pattern — critical for SQLite
//  (one connection per process)
// ─────────────────────────────────────────

// Dev: app.db at project root. Docker: /data/app.db via DATABASE_URL env var.
const DB_PATH = process.env.DATABASE_URL ?? path.join(process.cwd(), "app.db");

function createDb() {
  // Ensure the directory exists (important for Docker volume on first run)
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const sqlite = new Database(DB_PATH);

  // Performance tuning for SQLite
  sqlite.pragma("journal_mode = WAL");    // Write-Ahead Logging for concurrent reads
  sqlite.pragma("synchronous = NORMAL");  // Balance durability vs speed
  sqlite.pragma("foreign_keys = ON");

  return drizzle(sqlite, { schema });
}

// Prevent multiple instances in Next.js dev mode (hot reload)
const globalForDb = globalThis as unknown as { db: ReturnType<typeof createDb> };

export const db = globalForDb.db ?? createDb();

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}

export default db;
