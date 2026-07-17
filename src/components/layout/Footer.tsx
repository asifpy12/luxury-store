import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import NewsletterForm from "@/components/ui/NewsletterForm";

const COLUMNS = [
  {
    title: "Maison",
    links: [
      { label: "Our Story", href: "/" },
      { label: "The Ateliers", href: "/" },
      { label: "Sustainability", href: "/" },
      { label: "Careers", href: "/" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "Women", href: "/collections/women" },
      { label: "Men", href: "/collections/men" },
      { label: "Leather Goods", href: "/collections/leather-goods" },
      { label: "High Jewelry", href: "/collections/high-jewelry" },
      { label: "Fragrance", href: "/collections/fragrance" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Contact an Advisor", href: "/" },
      { label: "Shipping & Delivery", href: "/" },
      { label: "Returns & Exchanges", href: "/" },
      { label: "Product Care", href: "/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-luxury-obsidian text-luxury-cream">
      {/* Newsletter */}
      <div className="mx-auto max-w-[1680px] px-6 pt-24 pb-16 md:px-10 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-[10px] tracking-[0.5em] text-luxury-gold uppercase">
              The Private List
            </p>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] font-light md:text-5xl">
              Receive previews of the maison&apos;s{" "}
              <em className="font-light text-luxury-gold italic">
                new chapters
              </em>{" "}
              before the world.
            </h2>
          </div>
          <div className="flex items-end">
            <NewsletterForm dark />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1680px] px-6 md:px-10">
        <div className="h-px w-full bg-luxury-cream/10" />
      </div>

      {/* Multi-column grid */}
      <div className="mx-auto grid max-w-[1680px] gap-14 px-6 py-20 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl font-light tracking-[0.42em]">
            MONARCH
          </p>
          <p className="mt-3 text-[9px] tracking-[0.5em] text-luxury-gold uppercase">
            Maison de Couture — Est. 1921
          </p>
          <p className="mt-8 max-w-sm text-sm leading-relaxed font-light text-luxury-cream/55">
            Objects of permanence, hand-finished in our ateliers across Italy
            and France. Each piece is numbered, signed and built to be
            inherited.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-[10px] tracking-[0.4em] text-luxury-cream/40 uppercase">
              {col.title}
            </p>
            <ul className="mt-7 space-y-4">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1 text-sm font-light text-luxury-cream/75 transition-colors duration-500 hover:text-luxury-gold"
                  >
                    {l.label}
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.25}
                      className="opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-luxury-cream/10">
        <div className="mx-auto flex max-w-[1680px] flex-col gap-4 px-6 py-8 text-[10px] tracking-[0.25em] text-luxury-cream/35 uppercase md:flex-row md:items-center md:justify-between md:px-10">
          <p>© MMXXVI Monarch — All Rights Reserved</p>
          <div className="flex gap-8">
            <Link href="/" className="transition-colors hover:text-luxury-gold">
              Privacy
            </Link>
            <Link href="/" className="transition-colors hover:text-luxury-gold">
              Legal
            </Link>
            <Link href="/" className="transition-colors hover:text-luxury-gold">
              Cookies
            </Link>
          </div>
          <p>Paris — Milano — Tokyo — New York</p>
        </div>
      </div>
    </footer>
  );
}
