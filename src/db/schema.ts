import {pgTable, text, uuid} from "drizzle-orm/pg-core";

export const userTable = pgTable("user", { 
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
});

export const categoryTable = pgTable("category", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  slug: text().notNull().unique(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const productTable = pgTable("product", {
  id: uuid().primaryKey().defaultRandom(),
  categoryId: uuid().notNull().references(() => categoryTable.id),
  name: text().notNull(),
  slug: text().notNull().unique(),
  priceInCents: integer().notNull(),
  description: text().notNull(),
  imageUrl: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),

});