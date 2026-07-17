import { and, asc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { cartItems, categories, products } from "@/db/schema";
import type { CartLine, DisplayCategory, DisplayProduct } from "./types";

const productSelection = {
  id: products.id,
  name: products.name,
  slug: products.slug,
  price: products.price,
  description: products.description,
  materials: products.materials,
  details: products.details,
  image: products.image,
  featured: products.featured,
  categoryName: categories.name,
  categorySlug: categories.slug,
};

export async function listProducts(opts: {
  q?: string;
  categorySlug?: string;
  featured?: boolean;
  limit?: number;
}): Promise<DisplayProduct[]> {
  const conditions = [];

  if (opts.q) {
    const q = `%${opts.q.trim()}%`;
    conditions.push(
      or(
        ilike(products.name, q),
        ilike(products.description, q),
        ilike(products.materials, q),
        ilike(categories.name, q),
      ),
    );
  }
  if (opts.categorySlug) conditions.push(eq(categories.slug, opts.categorySlug));
  if (opts.featured !== undefined)
    conditions.push(eq(products.featured, opts.featured));

  return db
    .select(productSelection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(asc(products.id))
    .limit(opts.limit ?? 48);
}

export async function getProductBySlug(
  slug: string,
): Promise<DisplayProduct | null> {
  const rows = await db
    .select(productSelection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getRelatedProducts(
  product: DisplayProduct,
  limit = 3,
): Promise<DisplayProduct[]> {
  const sameChapter = await db
    .select(productSelection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(
      and(
        eq(categories.slug, product.categorySlug),
        ne(products.id, product.id),
      ),
    )
    .orderBy(asc(products.id))
    .limit(limit);

  if (sameChapter.length >= limit) return sameChapter;

  const fillers = await db
    .select(productSelection)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(
      and(eq(products.featured, true), ne(products.id, product.id)),
    )
    .orderBy(asc(products.id))
    .limit(limit - sameChapter.length);

  return [...sameChapter, ...fillers].slice(0, limit);
}

export async function getCategoriesWithCount(): Promise<DisplayCategory[]> {
  const rows = await db
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
      chapter: categories.chapter,
      tagline: categories.tagline,
      description: categories.description,
      image: categories.image,
      productCount: sql<number>`cast(count(${products.id}) as integer)`,
    })
    .from(categories)
    .leftJoin(products, eq(products.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(asc(categories.id));
  return rows;
}

export async function getCategoryBySlug(
  slug: string,
): Promise<DisplayCategory | null> {
  const rows = await getCategoriesWithCount();
  return rows.find((c) => c.slug === slug) ?? null;
}

/** Cart lines for a session, joined with product + category. */
export async function getCartLines(sessionId: string): Promise<CartLine[]> {
  const rows = await db
    .select({
      itemId: cartItems.id,
      quantity: cartItems.quantity,
      id: products.id,
      name: products.name,
      slug: products.slug,
      price: products.price,
      image: products.image,
      categoryName: categories.name,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(cartItems.sessionId, sessionId))
    .orderBy(asc(cartItems.id));

  return rows.map((r) => ({
    itemId: r.itemId,
    quantity: r.quantity,
    product: {
      id: r.id,
      name: r.name,
      slug: r.slug,
      price: r.price,
      image: r.image,
      categoryName: r.categoryName,
    },
  }));
}
