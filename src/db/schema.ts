import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const activities = pgTable('activities', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  startTime: text('start_time').notNull(), // Stored as "HH:MM" or string for easy inputs
  endTime: text('end_time').notNull(),
  remarks: text('remarks'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type NewActivity = typeof activities.$inferInsert;