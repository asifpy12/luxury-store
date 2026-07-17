import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

/* ─── Categories — the chapters of the maison ────────────────────── */
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  chapter: text("chapter").notNull().default("01"),
  tagline: text("tagline"),
  description: text("description"),
  image: text("image").notNull(),
});

/* ─── Products — objets de désir ─────────────────────────────────── */
export const products = pgTable(
  "products",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    categoryId: integer("category_id")
      .references(() => categories.id)
      .notNull(),
    price: integer("price").notNull(), // stored in cents
    description: text("description").notNull(),
    materials: text("materials"),
    details: text("details").array(),
    image: text("image").notNull(),
    featured: boolean("featured").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("products_category_idx").on(t.categoryId),
    index("products_featured_idx").on(t.featured),
  ],
);

/* ─── Cart — session-scoped shopping bag ─────────────────────────── */
export const cartItems = pgTable(
  "cart_items",
  {
    id: serial("id").primaryKey(),
    sessionId: text("session_id").notNull(),
    productId: integer("product_id")
      .references(() => products.id)
      .notNull(),
    quantity: integer("quantity").notNull().default(1),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("cart_session_idx").on(t.sessionId)],
);

export type CategoryRow = typeof categories.$inferSelect;
export type ProductRow = typeof products.$inferSelect;
export type CartItemRow = typeof cartItems.$inferSelect;
