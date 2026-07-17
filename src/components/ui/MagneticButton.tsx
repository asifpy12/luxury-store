"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "outline" | "gold";
  className?: string;
  withArrow?: boolean;
  disabled?: boolean;
};

const VARIANTS: Record<NonNullable<Props["variant"]>, string> = {
  dark: "bg-luxury-obsidian text-luxury-cream hover:bg-luxury-gold hover:text-luxury-obsidian",
  light:
    "bg-luxury-cream text-luxury-obsidian hover:bg-luxury-gold hover:text-luxury-obsidian",
  gold: "bg-luxury-gold text-luxury-obsidian hover:bg-luxury-obsidian hover:text-luxury-cream",
  outline:
    "border border-current bg-transparent hover:bg-luxury-obsidian hover:text-luxury-cream hover:border-luxury-obsidian",
};

/** A micro-interaction element that gravitates toward the cursor. */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "dark",
  className,
  withArrow = false,
  disabled = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 160, damping: 14, mass: 0.12 });
  const y = useSpring(rawY, { stiffness: 160, damping: 14, mass: 0.12 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * 0.32);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const inner = (
    <span
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-9 py-4 text-[10px] font-semibold tracking-[0.3em] uppercase transition-colors duration-700",
        VARIANTS[variant],
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          size={13}
          strokeWidth={1.5}
          className="transition-transform duration-500 group-hover:translate-x-1"
        />
      )}
    </span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} onClick={onClick}>
          {inner}
        </Link>
      ) : (
        <button type="button" onClick={onClick} disabled={disabled}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
