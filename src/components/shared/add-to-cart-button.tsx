"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  className?: string;
  variant?: "full" | "icon";
  size?: "md" | "lg";
}

/** Adds a product to the cart with optimistic feedback. Works without a backend. */
export function AddToCartButton({
  product,
  quantity = 1,
  className,
  variant = "full",
  size = "md",
}: AddToCartButtonProps) {
  const addItem = useCart((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    toast.success("Added to cart", {
      description: `${product.name}${quantity > 1 ? ` × ${quantity}` : ""}`,
    });
    window.setTimeout(() => setAdded(false), 1500);
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleAdd}
        aria-label={`Add ${product.name} to cart`}
        disabled={!product.inStock}
        className={cn(
          "flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-brand disabled:opacity-40",
          className,
        )}
      >
        {added ? (
          <Check className="size-4" />
        ) : (
          <ShoppingCart className="size-4" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={!product.inStock}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded font-semibold text-background transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        added ? "bg-brand" : "bg-foreground hover:bg-brand",
        size === "lg" ? "h-14 text-base" : "h-12 text-sm",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="size-5" /> Added
        </>
      ) : (
        <>
          <ShoppingCart className="size-5" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </>
      )}
    </button>
  );
}
