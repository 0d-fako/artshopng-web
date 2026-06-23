"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCart((s) => s.addItem);
  const [qty, setQty] = useState(1);

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => q + 1);

  const handleAdd = () => {
    addItem(product, qty);
    toast.success("Added to cart", {
      description: `${product.name} × ${qty}`,
    });
  };

  const handleBuyNow = () => {
    addItem(product, qty);
    router.push("/cart");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded border border-border">
          <button
            type="button"
            onClick={dec}
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center font-medium tabular-nums">{qty}</span>
          <button
            type="button"
            onClick={inc}
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <span className="text-sm text-muted-foreground">
          {product.inStock ? "In stock — ready to ship" : "Out of stock"}
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded bg-foreground text-base font-semibold text-background transition-colors hover:bg-brand disabled:opacity-50"
        >
          <ShoppingCart className="size-5" />
          Add to Cart
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={!product.inStock}
          className="inline-flex h-14 flex-1 items-center justify-center rounded bg-brand text-base font-semibold text-brand-foreground transition-colors hover:bg-brand-dark disabled:opacity-50"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
