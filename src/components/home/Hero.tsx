"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { LUXURY_EASE } from "@/lib/utils";

const VIDEO_SRC =
  "https://videos.pexels.com/video-files/7288877/7288877-uhd_4096_2160_25fps.mp4";

/** Cinematic full-viewport landing layer with parallax video and staggered type. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] overflow-hidden bg-luxury-obsidian"
    >
      {/* Media layer */}
      <motion.div style={{ y: mediaY }} className="absolute inset-0">
        <video
          src={VIDEO_SRC}
          poster="/images/hero-campaign.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-obsidian/50 via-luxury-obsidian/10 to-luxury-obsidian/70" />
      </motion.div>

      {/* Copy layer */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-14 md:pb-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.1, ease: LUXURY_EASE }}
          className="text-[10px] tracking-[0.55em] text-luxury-gold uppercase md:text-[11px]"
        >
          Fall–Winter MMXXVI — The Sovereign Collection
        </motion.p>

        <h1 className="mt-7 text-[13vw] leading-[0.95] font-light text-luxury-cream md:text-[7.2vw]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 2.25, ease: LUXURY_EASE }}
              className="block"
            >
              The New Vanguard
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 2.38, ease: LUXURY_EASE }}
              className="block font-light italic"
            >
              of Elegance
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.6, ease: LUXURY_EASE }}
          className="mt-7 max-w-md text-sm leading-relaxed font-light text-luxury-cream/75"
        >
          Sculpted tailoring, leather goods, high jewelry and fragrance —
          hand-finished in our ateliers, numbered, and built to be inherited.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.75, ease: LUXURY_EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="/collections" variant="light" withArrow>
            Explore the Collections
          </MagneticButton>
          <MagneticButton
            href="#maison"
            variant="outline"
            className="text-luxury-cream"
          >
            Discover the Maison
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.2 }}
        className="absolute right-8 bottom-8 z-10 hidden flex-col items-center gap-4 md:flex"
      >
        <span className="text-[9px] tracking-[0.5em] text-luxury-cream/60 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="h-16 w-px overflow-hidden bg-luxury-cream/20">
          <div className="animate-scroll-hint h-full w-full bg-luxury-gold" />
        </div>
      </motion.div>
    </section>
  );
}
