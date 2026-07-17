import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import VisualMarquee from "@/components/ui/VisualMarquee";
import { getCategoriesWithCount } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = { title: "The Collections" };

export default async function CollectionsPage() {
  const cats = await getCategoriesWithCount();

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1680px] px-6 pt-36 pb-20 text-center md:px-10 md:pt-48 md:pb-28">
        <Reveal>
          <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
            The Index — 05 Chapters
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl text-6xl leading-[0.98] font-light md:text-8xl">
            The <em className="text-luxury-gold italic">Collections</em>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed font-light text-luxury-smoke">
            Each chapter of the maison is a complete universe — explored
            slowly, crafted once, and offered in limited number.
          </p>
        </Reveal>
      </section>

      <VisualMarquee
        items={[
          "Chapter 01 — Women",
          "Chapter 02 — Men",
          "Chapter 03 — Leather Goods",
          "Chapter 04 — High Jewelry",
          "Chapter 05 — Fragrance",
        ]}
      />

      {/* Editorial chapter rows */}
      <section className="mx-auto max-w-[1680px] space-y-28 px-6 py-28 md:space-y-40 md:px-10 md:py-40">
        {cats.map((cat, i) => (
          <div
            key={cat.slug}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <Reveal
              className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}
            >
              <Link
                href={`/collections/${cat.slug}`}
                className="img-zoom-container group relative block aspect-[16/11] overflow-hidden bg-luxury-greige"
                aria-label={`Explore ${cat.name}`}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute bottom-5 left-5 bg-luxury-obsidian/75 px-4 py-2 text-[9px] tracking-[0.35em] text-luxury-cream uppercase">
                  {String(cat.productCount).padStart(2, "0")} Objets
                </span>
              </Link>
            </Reveal>

            <Reveal
              delay={0.12}
              className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}
            >
              <p className="text-[10px] tracking-[0.45em] text-luxury-gold uppercase">
                Chapter {cat.chapter}
              </p>
              <h2 className="mt-4 text-5xl leading-none font-light md:text-6xl">
                {cat.name}
              </h2>
              <p className="mt-3 text-lg font-light text-luxury-smoke italic">
                {cat.tagline}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed font-light text-luxury-obsidian/70">
                {cat.description}
              </p>
              <Link
                href={`/collections/${cat.slug}`}
                className="group mt-9 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.35em] uppercase"
              >
                <span className="link-underline">Discover the Chapter</span>
                <ArrowRight
                  size={13}
                  strokeWidth={1.5}
                  className="text-luxury-gold transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </Link>
            </Reveal>
          </div>
        ))}
      </section>
    </>
  );
}
