"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/shared/button-link";

export default function CartPage() {
  const mounted = useHasMounted();
  const { lines, setQuantity, removeItem, clear, subtotal } = useCart();

  if (!mounted) {
    return (
      <Container className="py-24">
        <div className="h-64 animate-pulse rounded-xl bg-surface-alt" />
      </Container>
    );
  }

  if (lines.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-surface-alt">
          <ShoppingBag className="size-8 text-muted-foreground" />
        </div>
        <div>
          <h1 className="font-heading text-2xl font-semibold">
            Your cart is empty
          </h1>
          <p className="mt-2 text-muted-foreground">
            Explore our curated supplies and find your next masterpiece.
          </p>
        </div>
        <ButtonLink href="/shop" variant="primary" size="lg">
          Start Shopping
        </ButtonLink>
      </Container>
    );
  }

  const total = subtotal();
  const shipping = total > 100000 ? 0 : 2500;

  return (
    <Container className="py-12 md:py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-3xl font-bold tracking-tight">
          Shopping Cart
        </h1>
        <button
          type="button"
          onClick={() => {
            clear();
            toast.success("Cart cleared");
          }}
          className="text-sm text-muted-foreground hover:text-destructive"
        >
          Clear all
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Line items */}
        <ul className="divide-y divide-border border-y border-border">
          {lines.map(({ product, quantity }) => (
            <li key={product.slug} className="flex gap-4 py-6">
              <Link
                href={`/product/${product.slug}`}
                className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-surface-alt sm:size-28"
              >
                {product.images[0] && (
                  <Image
                    src={product.images[0].url}
                    alt={product.images[0].alt}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                )}
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    {product.brand && (
                      <span className="text-xs text-muted-foreground">
                        {product.brand}
                      </span>
                    )}
                    <h3 className="font-heading text-sm font-semibold leading-snug">
                      <Link
                        href={`/product/${product.slug}`}
                        className="hover:text-brand"
                      >
                        {product.name}
                      </Link>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.slug)}
                    aria-label={`Remove ${product.name}`}
                    className="text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="mt-auto flex items-end justify-between pt-4">
                  <div className="flex items-center rounded border border-border">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(product.slug, quantity - 1)
                      }
                      aria-label="Decrease quantity"
                      className="flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(product.slug, quantity + 1)
                      }
                      aria-label="Increase quantity"
                      className="flex size-9 items-center justify-center text-muted-foreground hover:text-foreground"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <span className="font-heading font-bold">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="font-heading text-lg font-semibold">Order Summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-medium">{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="font-medium">
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-heading font-bold">
                {formatPrice(total + shipping)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() =>
              toast.info("Checkout coming soon", {
                description:
                  "Payment is handled by the backend, which is in progress.",
              })
            }
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand-dark"
          >
            Proceed to Checkout
          </button>
          <ButtonLink
            href="/shop"
            variant="ghost"
            size="md"
            className="mt-2 w-full"
          >
            Continue Shopping
          </ButtonLink>
        </aside>
      </div>
    </Container>
  );
}
