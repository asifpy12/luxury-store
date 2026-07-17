import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import ProductPanels from "@/components/product/ProductPanels";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return {
    title: product ? product.name : "Not Found",
    description: product?.description,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product, 3);

  return (
    <>
      <section className="mx-auto max-w-[1680px] px-6 pt-24 md:px-10 md:pt-32">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-[9px] tracking-[0.3em] text-luxury-smoke uppercase">
          <Link href="/collections" className="transition-colors hover:text-luxury-gold">
            Collections
          </Link>
          <ChevronRight size={10} strokeWidth={1.5} />
          <Link
            href={`/collections/${product.categorySlug}`}
            className="transition-colors hover:text-luxury-gold"
          >
            {product.categoryName}
          </Link>
          <ChevronRight size={10} strokeWidth={1.5} />
          <span className="text-luxury-obsidian">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="img-zoom-container relative aspect-[3/4] bg-luxury-greige">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-6">
              <Reveal delay={0.08}>
                <div className="img-zoom-container relative aspect-square bg-luxury-greige">
                  <Image
                    src={product.image}
                    alt={`${product.name} — texture study`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="scale-[1.6] object-cover object-top"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="img-zoom-container relative aspect-square bg-luxury-greige">
                  <Image
                    src={product.image}
                    alt={`${product.name} — detail study`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="scale-[1.6] object-cover object-bottom"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Purchase column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Link
                  href={`/collections/${product.categorySlug}`}
                  className="text-[10px] tracking-[0.45em] text-luxury-gold uppercase"
                >
                  {product.categoryName}
                </Link>
                <h1 className="mt-4 text-5xl leading-[1.02] font-light md:text-6xl">
                  {product.name}
                </h1>
                <div className="mt-6 flex items-baseline gap-4">
                  <p className="heading-serif text-3xl font-light">
                    {formatPrice(product.price)}
                  </p>
                  <p className="text-[9px] tracking-[0.25em] text-luxury-smoke uppercase">
                    Duties &amp; shipping included
                  </p>
                </div>

                <div className="mt-8 h-px w-full bg-luxury-obsidian/10" />

                <p className="mt-8 text-sm leading-relaxed font-light text-luxury-obsidian/80">
                  {product.description}
                </p>

                {product.materials && (
                  <p className="mt-6 border-l-2 border-luxury-gold pl-4 text-xs leading-relaxed font-light text-luxury-obsidian/70 italic">
                    {product.materials}
                  </p>
                )}

                <ProductPanels product={product} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Complete the chapter */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1680px] px-6 pt-32 pb-36 md:px-10 md:pt-44">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
                  Continue Exploring
                </p>
                <h2 className="mt-4 text-4xl leading-none font-light md:text-6xl">
                  Complete the <em className="text-luxury-gold italic">Chapter</em>
                </h2>
              </div>
              <Link
                href={`/collections/${product.categorySlug}`}
                className="link-underline pb-2 text-[10px] font-medium tracking-[0.3em] uppercase"
              >
                View {product.categoryName}
              </Link>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
