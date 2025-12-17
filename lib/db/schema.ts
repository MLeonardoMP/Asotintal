import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const supporters = pgTable("supporters", {
  id: uuid("id").defaultRandom().primaryKey(),
  nombre: text("nombre").notNull(),
  telefono: text("telefono").notNull(),
  barrio: text("barrio").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});