"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { LUXURY_EASE, formatPrice, lockScroll, unlockScroll } from "@/lib/utils";

/** Slide-out interactive shopping bag, synced to the database. */
export default function CartSheet() {
  const { cartOpen, closeCart } = useUI();
  const { lines, subtotal, count, setQuantity, remove } = useCart();

  useEffect(() => {
    if (cartOpen) lockScroll();
    else unlockScroll();
    return () => unlockScroll();
  }, [cartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={closeCart}
            className="absolute inset-0 bg-luxury-obsidian/45 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-luxury-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-luxury-obsidian/10 px-6">
              <p className="text-[11px] tracking-[0.35em] uppercase">
                Your Bag{" "}
                <span className="text-luxury-gold">({count})</span>
              </p>
              <button
                onClick={closeCart}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:rotate-90"
              >
                <X size={19} strokeWidth={1.25} />
              </button>
            </div>

            {/* Lines */}
            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
                  <ShoppingBag
                    size={36}
                    strokeWidth={0.75}
                    className="text-luxury-obsidian/25"
                  />
                  <div>
                    <p className="heading-serif text-2xl font-light">
                      Your bag is empty
                    </p>
                    <p className="mt-2 text-xs font-light text-luxury-smoke">
                      Fill it with objects of permanence.
                    </p>
                  </div>
                  <Link
                    href="/collections"
                    onClick={closeCart}
                    className="border border-luxury-obsidian px-8 py-3 text-[10px] font-semibold tracking-[0.3em] uppercase transition-colors duration-500 hover:bg-luxury-obsidian hover:text-luxury-cream"
                  >
                    Explore Collections
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-luxury-obsidian/10">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={line.itemId}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.5, ease: LUXURY_EASE }}
                        className="flex gap-5 py-6"
                      >
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={closeCart}
                          className="relative block h-28 w-22 shrink-0 overflow-hidden bg-luxury-greige"
                        >
                          <Image
                            src={line.product.image}
                            alt={line.product.name}
                            fill
                            sizes="88px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[9px] tracking-[0.25em] text-luxury-smoke uppercase">
                                {line.product.categoryName}
                              </p>
                              <Link
                                href={`/product/${line.product.slug}`}
                                onClick={closeCart}
                                className="heading-serif mt-1 block text-lg leading-tight font-light transition-colors hover:text-luxury-gold"
                              >
                                {line.product.name}
                              </Link>
                            </div>
                            <button
                              onClick={() => remove(line.itemId)}
                              aria-label="Remove item"
                              className="pt-1 text-luxury-obsidian/40 transition-colors hover:text-luxury-obsidian"
                            >
                              <Trash2 size={14} strokeWidth={1.25} />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-luxury-obsidian/15">
                              <button
                                onClick={() =>
                                  setQuantity(line.itemId, line.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
                              >
                                <Minus size={11} strokeWidth={1.5} />
                              </button>
                              <span className="w-8 text-center text-xs">
                                {line.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  setQuantity(line.itemId, line.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
                              >
                                <Plus size={11} strokeWidth={1.5} />
                              </button>
                            </div>
                            <p className="heading-serif text-base">
                              {formatPrice(line.product.price * line.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {lines.length > 0 && (
              <div className="border-t border-luxury-obsidian/10 px-6 py-6">
                <div className="flex items-baseline justify-between">
                  <p className="text-[10px] tracking-[0.35em] uppercase">
                    Subtotal
                  </p>
                  <p className="heading-serif text-2xl font-light">
                    {formatPrice(subtotal)}
                  </p>
                </div>
                <p className="mt-2 text-[10px] font-light tracking-wide text-luxury-smoke">
                  Complimentary shipping &amp; duties included worldwide.
                </p>
                <button className="mt-5 w-full bg-luxury-obsidian py-4 text-[10px] font-semibold tracking-[0.35em] text-luxury-cream uppercase transition-colors duration-500 hover:bg-luxury-gold hover:text-luxury-obsidian">
                  Proceed to Checkout
                </button>
                <button
                  onClick={closeCart}
                  className="link-underline mx-auto mt-4 block text-[10px] tracking-[0.3em] uppercase opacity-70"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
