"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setSent(true);
      }}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b pb-3 transition-colors duration-500",
          dark
            ? "border-luxury-cream/25 focus-within:border-luxury-gold"
            : "border-luxury-obsidian/25 focus-within:border-luxury-gold",
        )}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className={cn(
            "w-full bg-transparent text-sm font-light tracking-wide outline-none",
            dark
              ? "text-luxury-cream placeholder:text-luxury-cream/35"
              : "text-luxury-obsidian placeholder:text-luxury-obsidian/35",
          )}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 hover:scale-110",
            dark
              ? "bg-luxury-gold text-luxury-obsidian"
              : "bg-luxury-obsidian text-luxury-cream hover:bg-luxury-gold hover:text-luxury-obsidian",
          )}
        >
          {sent ? (
            <Check size={14} strokeWidth={1.5} />
          ) : (
            <ArrowRight size={14} strokeWidth={1.5} />
          )}
        </button>
      </div>
      <p
        className={cn(
          "mt-4 text-[10px] tracking-[0.3em] uppercase transition-opacity duration-700",
          dark ? "text-luxury-cream/40" : "text-luxury-obsidian/40",
          sent ? "opacity-100" : "opacity-0",
        )}
      >
        Welcome to the private list.
      </p>
    </form>
  );
}
