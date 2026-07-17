import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** The house easing curve — smooth deceleration, used everywhere. */
export const LUXURY_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

/** Price is stored in cents; luxury displays it without decimals. */
export function formatPrice(cents: number, currency = "$") {
  const value = cents / 100;
  return `${currency}${value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

/** Scroll lock helpers that cooperate with Lenis. */
export function lockScroll() {
  document.documentElement.style.overflow = "hidden";
  const lenis = (window as unknown as { __lenis?: { stop: () => void } }).__lenis;
  lenis?.stop();
}

export function unlockScroll() {
  document.documentElement.style.overflow = "";
  const lenis = (window as unknown as { __lenis?: { start: () => void } })
    .__lenis;
  lenis?.start();
}
