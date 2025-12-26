import { integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from 'drizzle-zod';

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
});

export const usersInsertSchema = createInsertSchema(usersTable);
export type User = typeof usersTable.$inferInsert;

export const todosTable = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer().notNull(),
  completed: integer().notNull().default(0),
  title: varchar({ length: 255 }).notNull(),
});

export const todosInsertSchema = createInsertSchema(todosTable);
export type Todo = typeof todosTable.$inferInsert;