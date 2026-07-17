"use client";

import { create } from "zustand";
import type { CartLine } from "@/lib/types";

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sid = window.localStorage.getItem("monarch_cart_sid");
  if (!sid) {
    sid = crypto.randomUUID();
    window.localStorage.setItem("monarch_cart_sid", sid);
  }
  return sid;
}

type CartState = {
  lines: CartLine[];
  loaded: boolean;
  busy: boolean;
  count: number;
  subtotal: number;
  init: () => Promise<void>;
  add: (productId: number, quantity?: number) => Promise<void>;
  setQuantity: (itemId: number, quantity: number) => Promise<void>;
  remove: (itemId: number) => Promise<void>;
};

async function fetchCart(): Promise<CartLine[]> {
  const sid = getSessionId();
  const res = await fetch(`/api/cart?sid=${encodeURIComponent(sid)}`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { lines: CartLine[] };
  return data.lines;
}

function compute(lines: CartLine[]) {
  return {
    count: lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: lines.reduce((n, l) => n + l.quantity * l.product.price, 0),
  };
}

export const useCart = create<CartState>((set, get) => ({
  lines: [],
  loaded: false,
  busy: false,
  count: 0,
  subtotal: 0,

  init: async () => {
    if (get().loaded) return;
    const lines = await fetchCart();
    set({ lines, loaded: true, ...compute(lines) });
  },

  add: async (productId, quantity = 1) => {
    set({ busy: true });
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sid: getSessionId(), productId, quantity }),
      });
      if (res.ok) {
        const lines = await fetchCart();
        set({ lines, ...compute(lines) });
      }
    } finally {
      set({ busy: false });
    }
  },

  setQuantity: async (itemId, quantity) => {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity }),
    });
    if (res.ok) {
      const lines = await fetchCart();
      set({ lines, ...compute(lines) });
    }
  },

  remove: async (itemId) => {
    const res = await fetch(`/api/cart?itemId=${itemId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const lines = await fetchCart();
      set({ lines, ...compute(lines) });
    }
  },
}));
