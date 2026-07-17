"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import type { DisplayProduct } from "@/lib/types";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { LUXURY_EASE, formatPrice, cn } from "@/lib/utils";

function AccordionItem({
  title,
  children,
  open,
  onToggle,
}: {
  title: string;
  children: React.ReactNode;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-luxury-obsidian/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">
          {title}
        </span>
        {open ? (
          <Minus size={14} strokeWidth={1.25} className="text-luxury-gold" />
        ) : (
          <Plus size={14} strokeWidth={1.25} />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm leading-relaxed font-light text-luxury-obsidian/70">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Purchase panel — quantity, add-to-bag and detail accordions. */
export default function ProductPanels({
  product,
}: {
  product: DisplayProduct;
}) {
  const [qty, setQty] = useState(1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const add = useCart((s) => s.add);
  const busy = useCart((s) => s.busy);
  const openCart = useUI((s) => s.openCart);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div>
      {/* Quantity + add to bag */}
      <div className="mt-9 flex items-stretch gap-4">
        <div className="flex items-center border border-luxury-obsidian/20">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Decrease quantity"
            className="flex h-13 w-11 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
          >
            <Minus size={12} strokeWidth={1.5} />
          </button>
          <span className="w-10 text-center text-sm">{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            aria-label="Increase quantity"
            className="flex h-13 w-11 items-center justify-center transition-colors hover:bg-luxury-obsidian hover:text-luxury-cream"
          >
            <Plus size={12} strokeWidth={1.5} />
          </button>
        </div>
        <button
          disabled={busy}
          onClick={async () => {
            await add(product.id, qty);
            openCart();
          }}
          className={cn(
            "flex-1 bg-luxury-obsidian py-4 text-[10px] font-semibold tracking-[0.3em] text-luxury-cream uppercase transition-colors duration-500 hover:bg-luxury-gold hover:text-luxury-obsidian",
            busy && "opacity-60",
          )}
        >
          {busy ? "Adding…" : `Add to Bag — ${formatPrice(product.price * qty)}`}
        </button>
      </div>

      {/* Trust row */}
      <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
        {[
          { Icon: Truck, label: "Complimentary Delivery" },
          { Icon: ShieldCheck, label: "Certified Authentic" },
          { Icon: RotateCcw, label: "30-Day Returns" },
        ].map(({ Icon, label }) => (
          <span
            key={label}
            className="flex items-center gap-2 text-[9px] tracking-[0.2em] text-luxury-smoke uppercase"
          >
            <Icon size={14} strokeWidth={1.25} className="text-luxury-gold" />
            {label}
          </span>
        ))}
      </div>

      {/* Accordions */}
      <div className="mt-10 border-t border-luxury-obsidian/10">
        <AccordionItem
          title="Details & Craftsmanship"
          open={openIndex === 0}
          onToggle={() => toggle(0)}
        >
          <ul className="space-y-2">
            {(product.details ?? []).map((d) => (
              <li key={d} className="flex gap-3">
                <span className="text-luxury-gold">—</span>
                {d}
              </li>
            ))}
          </ul>
        </AccordionItem>
        <AccordionItem
          title="Shipping & Returns"
          open={openIndex === 1}
          onToggle={() => toggle(1)}
        >
          Complimentary express shipping worldwide within 2–4 business days,
          delivered in the signature lacquered coffret. Returns are
          complimentary within 30 days — an advisor will arrange collection
          from your door.
        </AccordionItem>
        <AccordionItem
          title="Care & Services"
          open={openIndex === 2}
          onToggle={() => toggle(2)}
        >
          Every Monarch piece carries a lifetime care promise. Bring it to any
          boutique for complimentary conditioning, pressing or servicing —
          forever, without appointment.
        </AccordionItem>
      </div>
    </div>
  );
}
