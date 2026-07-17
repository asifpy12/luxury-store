"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Search, Loader2 } from "lucide-react";
import type { DisplayProduct } from "@/lib/types";
import { useUI } from "@/store/ui";
import { LUXURY_EASE, formatPrice, lockScroll, unlockScroll } from "@/lib/utils";

const POPULAR = ["Cashmere", "Top Handle", "Gold", "Amber", "Silk"];

/** Full-screen cinematic search engine over the boutique catalogue. */
export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DisplayProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      lockScroll();
      setTimeout(() => inputRef.current?.focus(), 450);
    } else {
      unlockScroll();
      setQuery("");
      setResults([]);
    }
    return () => unlockScroll();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeSearch]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(async () => {
      const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = (await res.json()) as { products: DisplayProduct[] };
        setResults(data.products);
      }
      setLoading(false);
    }, 280);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-luxury-cream/[0.985] backdrop-blur-xl"
        >
          {/* Top bar */}
          <div className="flex h-16 items-center justify-between px-6 md:h-20 md:px-10">
            <p className="text-[10px] tracking-[0.5em] text-luxury-obsidian/50 uppercase">
              Search the Maison
            </p>
            <button
              onClick={closeSearch}
              aria-label="Close search"
              className="flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:rotate-90"
            >
              <X size={20} strokeWidth={1.25} />
            </button>
          </div>

          <div className="mx-auto w-full max-w-5xl px-6 pt-10 pb-24 md:pt-16">
            {/* Oversized serif input */}
            <div className="flex items-center gap-5 border-b border-luxury-obsidian/20 pb-5 transition-colors duration-500 focus-within:border-luxury-gold">
              {loading ? (
                <Loader2
                  size={22}
                  strokeWidth={1.25}
                  className="animate-spin text-luxury-gold"
                />
              ) : (
                <Search
                  size={22}
                  strokeWidth={1.25}
                  className="text-luxury-obsidian/40"
                />
              )}
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you seeking?"
                className="heading-serif w-full bg-transparent text-4xl font-light outline-none placeholder:text-luxury-obsidian/25 md:text-6xl"
              />
            </div>

            {/* Popular terms */}
            {!query && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <span className="mr-2 text-[10px] tracking-[0.35em] text-luxury-smoke uppercase">
                  Popular
                </span>
                {POPULAR.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="border border-luxury-obsidian/15 px-5 py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-500 hover:border-luxury-obsidian hover:bg-luxury-obsidian hover:text-luxury-cream"
                  >
                    {term}
                  </button>
                ))}
              </motion.div>
            )}

            {/* Live results */}
            {query && !loading && (
              <p className="mt-10 text-[10px] tracking-[0.35em] text-luxury-smoke uppercase">
                {results.length} result{results.length === 1 ? "" : "s"} for
                “{query}”
              </p>
            )}
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
              {results.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.06,
                    ease: LUXURY_EASE,
                  }}
                >
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="img-zoom-container relative aspect-[3/4] bg-luxury-greige">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="mt-4 text-[9px] tracking-[0.25em] text-luxury-smoke uppercase">
                      {p.categoryName}
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <h3 className="text-lg leading-tight font-light transition-colors duration-500 group-hover:text-luxury-gold">
                        {p.name}
                      </h3>
                      <span className="heading-serif text-sm whitespace-nowrap text-luxury-obsidian/75">
                        {formatPrice(p.price)}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
