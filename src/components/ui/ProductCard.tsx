"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import type { DisplayProduct } from "@/lib/types";
import { useUI } from "@/store/ui";
import { formatPrice, cn } from "@/lib/utils";
import Reveal from "./Reveal";

/** Zoom-on-hover boutique grid component with quick-view affordance. */
export default function ProductCard({
  product,
  index = 0,
  reveal = true,
}: {
  product: DisplayProduct;
  index?: number;
  reveal?: boolean;
}) {
  const setQuickView = useUI((s) => s.setQuickView);

  const card = (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
      aria-label={product.name}
    >
      <div className="img-zoom-container relative aspect-[3/4] bg-luxury-greige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        {/* Quick view — slides up on hover */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center transition-transform duration-700 ease-luxury-glide group-hover:translate-y-0"
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickView(product);
            }}
            className="pointer-events-auto luxury-blur-entrance mb-4 flex items-center gap-2 px-6 py-3 text-[10px] font-semibold tracking-[0.3em] text-luxury-obsidian uppercase transition-colors duration-500 hover:bg-luxury-obsidian hover:text-luxury-cream"
          >
            <Eye size={13} strokeWidth={1.5} />
            Quick View
          </button>
        </span>
        {/* Chapter tag */}
        <span className="absolute top-4 left-4 text-[9px] tracking-[0.3em] text-luxury-obsidian/50 uppercase">
          {product.categoryName}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 pt-5 pb-1">
        <div>
          <h3 className="text-xl leading-tight font-light transition-colors duration-500 group-hover:text-luxury-gold">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] tracking-[0.25em] text-luxury-smoke uppercase">
            Maison Monarch
          </p>
        </div>
        <p className="heading-serif pt-0.5 text-lg whitespace-nowrap text-luxury-obsidian/80">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );

  return reveal ? (
    <Reveal delay={Math.min(index * 0.08, 0.4)}>{card}</Reveal>
  ) : (
    card
  );
}

export { cn };
