import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const connectionString = process.env.NEON_DATABASE_URL;

// For local-first dev, allow missing env and fall back to undefined client.
export const db = connectionString
  ? drizzle(neon(connectionString), { schema })
  : undefined;

export type DBClient = NonNullable<typeof db>;

export { schema };