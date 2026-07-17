import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { getCategoriesWithCount, getCategoryBySlug, listProducts } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ category: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { category } = await params;
  const cat = await getCategoryBySlug(category);
  return { title: cat ? cat.name : "Collection" };
}

/** Editorial asymmetric spans — the boutique grid reads like a lookbook. */
const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export default async function CategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params;
  const [cat, cats] = await Promise.all([
    getCategoryBySlug(slug),
    getCategoriesWithCount(),
  ]);
  if (!cat) notFound();
  const items = await listProducts({ categorySlug: slug });

  return (
    <>
      {/* Chapter hero */}
      <section className="bg-luxury-greige">
        <div className="mx-auto max-w-[1680px] px-6 pt-36 pb-16 text-center md:px-10 md:pt-48 md:pb-24">
          <Reveal>
            <nav className="flex items-center justify-center gap-2 text-[9px] tracking-[0.3em] text-luxury-smoke uppercase">
              <Link href="/collections" className="transition-colors hover:text-luxury-gold">
                Collections
              </Link>
              <ChevronRight size={10} strokeWidth={1.5} />
              <span className="text-luxury-obsidian">{cat.name}</span>
            </nav>
            <p className="mt-8 text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
              Chapter {cat.chapter} — {cat.tagline}
            </p>
            <h1 className="mt-5 text-6xl leading-[0.98] font-light md:text-8xl">
              {cat.name}
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed font-light text-luxury-smoke">
              {cat.description}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Chapter nav strip */}
      <div className="no-scrollbar flex justify-start gap-8 overflow-x-auto border-b border-luxury-obsidian/10 px-6 py-5 md:justify-center md:px-10">
        {cats.map((c) => (
          <Link
            key={c.slug}
            href={`/collections/${c.slug}`}
            className={cn(
              "text-[10px] tracking-[0.25em] whitespace-nowrap uppercase transition-colors duration-500",
              c.slug === slug
                ? "border-b border-luxury-gold pb-1 text-luxury-gold"
                : "text-luxury-smoke hover:text-luxury-obsidian",
            )}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {/* Lookbook grid */}
      <section className="mx-auto max-w-[1680px] px-6 pt-16 pb-36 md:px-10 md:pt-24">
        <div className="grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24">
          {items.map((p, i) => (
            <div
              key={p.id}
              className={cn(SPANS[i % SPANS.length], i % 2 === 1 && "md:mt-24")}
            >
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>

        {/* Fin */}
        <Reveal className="mt-32 text-center">
          <div className="mx-auto h-px w-24 bg-luxury-gold" />
          <p className="heading-serif mt-6 text-2xl font-light italic">
            Fin — the complete capsule of {String(items.length).padStart(2, "0")}{" "}
            objets
          </p>
          <Link
            href="/collections"
            className="link-underline mt-6 inline-block text-[10px] tracking-[0.3em] text-luxury-smoke uppercase"
          >
            Return to the Index
          </Link>
        </Reveal>
      </section>
    </>
  );
}
