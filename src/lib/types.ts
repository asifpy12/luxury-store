/** A product joined with its category — the shape every UI surface consumes. */
export type DisplayProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  description: string;
  materials: string | null;
  details: string[] | null;
  image: string;
  featured: boolean;
  categoryName: string;
  categorySlug: string;
};

export type DisplayCategory = {
  id: number;
  name: string;
  slug: string;
  chapter: string;
  tagline: string | null;
  description: string | null;
  image: string;
  productCount: number;
};

export type CartLine = {
  itemId: number;
  quantity: number;
  product: Pick<
    DisplayProduct,
    "id" | "name" | "slug" | "price" | "image" | "categoryName"
  >;
};
