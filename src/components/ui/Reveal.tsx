"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { LUXURY_EASE } from "@/lib/utils";

/** Scroll-triggered editorial entrance — soft rise with gentle rest. */
export default function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
