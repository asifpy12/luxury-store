"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { cn, LUXURY_EASE, lockScroll, unlockScroll } from "@/lib/utils";

const CATEGORY_LINKS = [
  { label: "Collections", href: "/collections" },
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Leather Goods", href: "/collections/leather-goods" },
  { label: "High Jewelry", href: "/collections/high-jewelry" },
  { label: "Fragrance", href: "/collections/fragrance" },
];

/** Routes opening on a dark cinematic hero — nav floats white over them. */
const DARK_HERO_ROUTES = new Set(["/", "/collections"]);

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { openCart, openSearch, menuOpen, openMenu, closeMenu } = useUI();
  const count = useCart((s) => s.count);
  const init = useCart((s) => s.init);

  const overDarkHero = DARK_HERO_ROUTES.has(pathname);

  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    const onScroll = () => {
      const threshold = overDarkHero ? window.innerHeight * 0.72 : 24;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overDarkHero, pathname]);

  useEffect(() => {
    if (menuOpen) lockScroll();
    else unlockScroll();
    return () => unlockScroll();
  }, [menuOpen]);

  useEffect(() => closeMenu(), [pathname, closeMenu]);

  const light = !overDarkHero || scrolled;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 2, ease: LUXURY_EASE }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          light
            ? "luxury-blur-entrance border-b border-luxury-obsidian/10 text-luxury-obsidian"
            : "border-b border-transparent bg-transparent text-luxury-cream",
        )}
      >
        <div className="mx-auto grid h-16 max-w-[1680px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-10">
          {/* Left — chapter links */}
          <nav className="hidden items-center gap-7 lg:flex">
            {CATEGORY_LINKS.slice(1).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="link-underline text-[10px] font-medium tracking-[0.22em] uppercase opacity-80 transition-opacity hover:opacity-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <button
            onClick={openMenu}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-start lg:hidden"
          >
            <Menu size={20} strokeWidth={1.25} />
          </button>

          {/* Center — the wordmark */}
          <Link
            href="/"
            className="group flex flex-col items-center justify-center py-2"
          >
            <span className="font-serif text-xl leading-none font-light tracking-[0.42em] md:text-[22px]">
              MONARCH
            </span>
            <span
              className={cn(
                "mt-1.5 hidden text-[8px] tracking-[0.5em] uppercase transition-colors duration-700 md:block",
                light ? "text-luxury-gold" : "text-luxury-gold",
              )}
            >
              Maison de Couture
            </span>
          </Link>

          {/* Right — instruments */}
          <div className="flex items-center justify-end gap-1 md:gap-3">
            <Link
              href="/collections"
              className="link-underline mr-3 hidden text-[10px] font-medium tracking-[0.22em] uppercase opacity-80 transition-opacity hover:opacity-100 lg:block"
            >
              The Collections
            </Link>
            <button
              onClick={openSearch}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110"
            >
              <Search size={18} strokeWidth={1.25} />
            </button>
            <button
              onClick={openCart}
              aria-label="Open bag"
              className="relative flex h-10 w-10 items-center justify-center transition-transform duration-500 hover:scale-110"
            >
              <ShoppingBag size={18} strokeWidth={1.25} />
              {count > 0 && (
                <span className="absolute top-1 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-luxury-gold text-[9px] font-semibold text-luxury-obsidian">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile chapter menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-luxury-obsidian text-luxury-cream"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-serif text-lg tracking-[0.42em]">
                MONARCH
              </span>
              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center"
              >
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
              {CATEGORY_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: LUXURY_EASE }}
                >
                  <Link
                    href={l.href}
                    className="heading-serif block py-3 text-4xl font-light transition-colors duration-500 hover:text-luxury-gold sm:text-5xl"
                  >
                    <span className="mr-4 align-middle text-[10px] tracking-[0.3em] text-luxury-gold">
                      0{i + 1}
                    </span>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <p className="px-8 pb-10 text-[10px] tracking-[0.4em] text-luxury-cream/40 uppercase">
              Paris — Milano — Tokyo
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
