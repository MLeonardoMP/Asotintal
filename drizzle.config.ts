import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    // Neon connection string, e.g. postgres://user:password@host/db
    url: process.env.NEON_DATABASE_URL || "",
  },
});