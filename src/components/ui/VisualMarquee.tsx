import { Asterisk } from "lucide-react";

/** Kinetic text banner — an infinite ribbon of maison declarations. */
export default function VisualMarquee({
  items,
  tone = "cream",
}: {
  items: string[];
  tone?: "cream" | "obsidian";
}) {
  const row = (ariaHidden: boolean) => (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="heading-serif px-8 text-2xl font-light tracking-wide whitespace-nowrap italic md:text-3xl">
            {item}
          </span>
          <Asterisk
            size={15}
            strokeWidth={1.25}
            className="shrink-0 text-luxury-gold"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={
        tone === "obsidian"
          ? "overflow-hidden border-y border-luxury-cream/10 bg-luxury-obsidian py-6 text-luxury-cream"
          : "overflow-hidden border-y border-luxury-obsidian/10 bg-luxury-cream py-6 text-luxury-obsidian"
      }
    >
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
