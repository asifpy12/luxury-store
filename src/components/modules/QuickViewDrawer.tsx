"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { LUXURY_EASE, formatPrice, lockScroll, unlockScroll } from "@/lib/utils";

/** Details drawer — a swift glance at an objet without leaving the grid. */
export default function QuickViewDrawer() {
  const { quickView, setQuickView, openCart } = useUI();
  const add = useCart((s) => s.add);
  const busy = useCart((s) => s.busy);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (quickView) {
      lockScroll();
      setQty(1);
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [quickView]);

  const close = () => setQuickView(null);

  return (
    <AnimatePresence>
      {quickView && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={close}
            className="absolute inset-0 bg-luxury-obsidian/45 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="absolute top-0 right-0 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-luxury-cream shadow-2xl"
          >
            <div className="relative aspect-[4/3] w-full shrink-0 bg-luxury-greige">
              <Image
                src={quickView.image}
                alt={quickView.name}
                fill
                sizes="(max-width: 768px) 100vw, 512px"
                className="object-cover"
                priority
              />
              <button
                onClick={close}
                aria-label="Close quick view"
                className="luxury-blur-entrance absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 hover:rotate-90"
              >
                <X size={18} strokeWidth={1.25} />
              </button>
              <span className="absolute bottom-4 left-4 bg-luxury-obsidian/80 px-4 py-2 text-[9px] tracking-[0.3em] text-luxury-cream uppercase">
                {quickView.categoryName}
              </span>
            </div>

            <div className="flex flex-1 flex-col px-7 py-8">
              <h3 className="text-3xl leading-tight font-light">
                {quickView.name}
              </h3>
              <p className="heading-serif mt-3 text-xl text-luxury-obsidian/80">
                {formatPrice(quickView.price)}
              </p>
              <p className="mt-5 text-sm leading-relaxed font-light text-luxury-smoke">
                {quickView.description}
              </p>

              {quickView.materials && (
                <p className="mt-6 border-l-2 border-luxury-gold pl-4 text-xs leading-relaxed font-light text-luxury-obsidian/70 italic">
                  {quickView.materials}
                </p>
              )}

              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center border border-luxury-obsidian/20">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
                  >
                    <Minus size={12} strokeWidth={1.5} />
                  </button>
                  <span className="w-10 text-center text-sm">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
                  >
                    <Plus size={12} strokeWidth={1.5} />
                  </button>
                </div>
                <button
                  disabled={busy}
                  onClick={async () => {
                    await add(quickView.id, qty);
                    openCart();
                  }}
                  className="flex-1 bg-luxury-obsidian py-4 text-[10px] font-semibold tracking-[0.3em] text-luxury-cream uppercase transition-colors duration-500 hover:bg-luxury-gold hover:text-luxury-obsidian disabled:opacity-60"
                >
                  Add to Bag — {formatPrice(quickView.price * qty)}
                </button>
              </div>

              <Link
                href={`/product/${quickView.slug}`}
                onClick={close}
                className="link-underline mx-auto mt-7 text-[10px] tracking-[0.35em] uppercase opacity-70"
              >
                View Full Details
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
