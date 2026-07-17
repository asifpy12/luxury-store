import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import VisualMarquee from "@/components/ui/VisualMarquee";
import ProductCard from "@/components/ui/ProductCard";
import Reveal from "@/components/ui/Reveal";
import NewsletterForm from "@/components/ui/NewsletterForm";
import MagneticButton from "@/components/ui/MagneticButton";
import { getCategoriesWithCount, listProducts } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { DisplayCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

const MARQUEE_ITEMS = [
  "The Sovereign Collection",
  "Hand-Finished in Italy",
  "Fall–Winter MMXXVI",
  "Complimentary Worldwide Shipping",
  "Numbered & Signed by the Artisan",
];

function CategoryTile({
  cat,
  className,
  aspect = "aspect-[3/4]",
}: {
  cat: DisplayCategory;
  className?: string;
  aspect?: string;
}) {
  return (
    <div className={className}>
      <Link
        href={`/collections/${cat.slug}`}
        className={cn(
          "img-zoom-container group relative block overflow-hidden bg-luxury-greige",
          aspect,
        )}
        aria-label={cat.name}
      >
        <Image
          src={cat.image}
          alt={cat.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-obsidian/65 via-luxury-obsidian/5 to-transparent" />
        <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between">
          <div className="text-luxury-cream">
            <p className="text-[9px] tracking-[0.45em] text-luxury-gold uppercase">
              Chapter {cat.chapter}
            </p>
            <h3 className="mt-2 text-3xl font-light md:text-4xl">{cat.name}</h3>
            <p className="mt-1 text-xs font-light text-luxury-cream/70 italic">
              {cat.tagline}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-luxury-cream/40 text-luxury-cream transition-all duration-700 group-hover:border-luxury-gold group-hover:bg-luxury-gold group-hover:text-luxury-obsidian">
            <ArrowRight size={15} strokeWidth={1.25} />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const [featured, cats] = await Promise.all([
    listProducts({ featured: true, limit: 6 }),
    getCategoriesWithCount(),
  ]);

  return (
    <>
      <Hero />
      <VisualMarquee items={MARQUEE_ITEMS} />

      {/* 01 — The Collections */}
      <section className="mx-auto max-w-[1680px] px-6 pt-28 pb-36 md:px-10 md:pt-40 md:pb-48">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
                01 — The Collections
              </p>
              <h2 className="mt-5 text-5xl leading-[1.02] font-light md:text-7xl">
                Five Chapters of{" "}
                <em className="text-luxury-gold italic">the Maison</em>
              </h2>
            </div>
            <Link
              href="/collections"
              className="link-underline pb-2 text-[10px] font-medium tracking-[0.3em] uppercase"
            >
              View the Complete Index
            </Link>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3">
          {cats.slice(0, 3).map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 0.12}>
              <CategoryTile
                cat={cat}
                className={cn(i === 1 && "md:translate-y-14")}
              />
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-12 md:pt-14">
          {cats.slice(3).map((cat, i) => (
            <Reveal
              key={cat.slug}
              delay={i * 0.12}
              className={i === 0 ? "md:col-span-7" : "md:col-span-5"}
            >
              <CategoryTile cat={cat} aspect="aspect-[16/9]" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 02 — Objets de Désir */}
      <section className="border-t border-luxury-obsidian/10 bg-luxury-cream">
        <div className="mx-auto max-w-[1680px] px-6 py-28 md:px-10 md:py-40">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
                  02 — Objets de Désir
                </p>
                <h2 className="mt-5 max-w-2xl text-5xl leading-[1.02] font-light md:text-7xl">
                  The Season&apos;s{" "}
                  <em className="text-luxury-gold italic">Significant</em>{" "}
                  Pieces
                </h2>
              </div>
              <MagneticButton href="/collections" variant="outline" withArrow>
                Shop All
              </MagneticButton>
            </div>
          </Reveal>

          <div className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:mt-20">
            {featured.map((p, i) => (
              <div
                key={p.id}
                className="w-[76vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[24vw]"
              >
                <ProductCard product={p} index={i} reveal={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — La Maison */}
      <section id="maison" className="bg-luxury-greige">
        <div className="mx-auto grid max-w-[1680px] gap-14 px-6 py-28 md:px-10 md:py-44 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
                03 — La Maison
              </p>
              <h2 className="mt-6 text-4xl leading-[1.08] font-light md:text-6xl">
                “We do not chase seasons.{" "}
                <em className="text-luxury-gold italic">
                  We compose permanence.”
                </em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg text-sm leading-relaxed font-light text-luxury-obsidian/75">
                Founded in 1921, MONARCH remains one of the last houses where
                a single artisan follows a single object from raw cloth to
                final polish. No assembly line, no shortcuts — only the slow,
                deliberate choreography of the hand.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-12 grid grid-cols-3 gap-6">
                {[
                  ["1921", "House Est."],
                  ["128", "Master Artisans"],
                  ["9 hrs", "Hand-Stitching"],
                ].map(([num, label]) => (
                  <div key={label} className="border-t border-luxury-obsidian/15 pt-5">
                    <p className="heading-serif text-3xl text-luxury-gold md:text-4xl">
                      {num}
                    </p>
                    <p className="mt-2 text-[9px] tracking-[0.3em] text-luxury-smoke uppercase">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.26}>
              <div className="mt-12">
                <MagneticButton href="/collections" variant="dark" withArrow>
                  Enter the Atelier
                </MagneticButton>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative">
            <div className="img-zoom-container relative aspect-[3/4] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pexels.com/photos/4452615/pexels-photo-4452615.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1600&w=1200"
                alt="An artisan hand-stitching leather in the Monarch atelier"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[9px] tracking-[0.35em] text-luxury-smoke uppercase">
              Atelier N°4 — Firenze, Italia
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial band */}
      <section className="relative flex h-[72vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-campaign.jpg"
          alt="Monarch couture campaign"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-luxury-obsidian/50" />
        <Reveal className="relative z-10 px-6 text-center">
          <p className="heading-serif mx-auto max-w-4xl text-4xl leading-tight font-light text-luxury-cream italic md:text-6xl">
            “Elegance is the only beauty that never fades.”
          </p>
          <p className="mt-8 text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
            — The House Philosophy
          </p>
        </Reveal>
      </section>

      {/* The Private List */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center md:py-40">
        <Reveal>
          <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
            04 — The Private List
          </p>
          <h2 className="mt-6 text-4xl leading-tight font-light md:text-6xl">
            Enter the{" "}
            <em className="text-luxury-gold italic">World</em> of Monarch
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed font-light text-luxury-smoke">
            Private previews, atelier invitations and first access to numbered
            pieces — reserved for the list.
          </p>
          <div className="mt-12 flex justify-center">
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
