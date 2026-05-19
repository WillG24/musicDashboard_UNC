import type { Config } from "drizzle-kit";

export default {
  schema: "./lib/db/schema.ts",
  out: "./lib/db/migrations",
  dialect: "sqlite",
  dbCredentials: {
    // Dev: DB lives at project root (no directory needed)
    // Docker: overridden by DATABASE_URL=/data/app.db (volume)
    url: process.env.DATABASE_URL ?? "./app.db",
  },
} satisfies Config;
