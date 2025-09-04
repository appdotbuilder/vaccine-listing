import { serial, text, pgTable, timestamp, boolean, integer, json } from 'drizzle-orm/pg-core';

export const vaccinesTable = pgTable('vaccines', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  manufacturer: text('manufacturer').notNull(),
  diseases_protected: json('diseases_protected').$type<string[]>().notNull(), // Array of disease names stored as JSON
  is_available: boolean('is_available').notNull(),
  min_age_months: integer('min_age_months').notNull(), // Minimum age in months (0-180 for 0-15 years)
  max_age_months: integer('max_age_months').notNull(), // Maximum age in months (0-180 for 0-15 years)
  side_effects: json('side_effects').$type<string[]>().notNull(), // Array of side effects stored as JSON
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// TypeScript type for the table schema
export type Vaccine = typeof vaccinesTable.$inferSelect; // For SELECT operations
export type NewVaccine = typeof vaccinesTable.$inferInsert; // For INSERT operations

// Important: Export all tables for proper query building
export const tables = { vaccines: vaccinesTable };