"use client";

/**
 * Client-side cart store (zustand + localStorage persistence).
 *
 * Fully functional without a backend. When checkout/payments come online,
 * call the orders service from `checkout()` — the cart shape stays the same.
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "@/lib/types";

interface CartState {
  lines: CartLine[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
  // Derived helpers
  count: () => number;
  subtotal: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find(
            (l) => l.product.slug === product.slug,
          );
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.product.slug === product.slug
                  ? { ...l, quantity: l.quantity + quantity }
                  : l,
              ),
            };
          }
          return { lines: [...state.lines, { product, quantity }] };
        }),

      removeItem: (slug) =>
        set((state) => ({
          lines: state.lines.filter((l) => l.product.slug !== slug),
        })),

      setQuantity: (slug, quantity) =>
        set((state) => ({
          lines: state.lines
            .map((l) =>
              l.product.slug === slug
                ? { ...l, quantity: Math.max(0, quantity) }
                : l,
            )
            .filter((l) => l.quantity > 0),
        })),

      clear: () => set({ lines: [] }),

      count: () => get().lines.reduce((sum, l) => sum + l.quantity, 0),

      subtotal: () =>
        get().lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    }),
    {
      name: "artshopng-cart",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);
