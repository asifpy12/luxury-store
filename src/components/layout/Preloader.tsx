"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/utils";

const WORD = "MONARCH".split("");

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-luxury-obsidian"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: LUXURY_EASE }}
        >
          <div className="flex overflow-hidden">
            {WORD.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.08 * i,
                  ease: LUXURY_EASE,
                }}
                className="font-serif text-[13vw] leading-none font-light tracking-[0.18em] text-luxury-cream sm:text-6xl"
              >
                {letter}
              </motion.span>
            ))}
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.7, ease: LUXURY_EASE }}
            className="mt-6 h-px w-40 origin-center bg-luxury-gold"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-5 text-[10px] tracking-[0.5em] text-luxury-gold uppercase"
          >
            Maison de Couture
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
