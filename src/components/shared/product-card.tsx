import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductBadge } from "./product-badge";
import { Rating } from "./rating";

interface ProductCardProps {
  product: Product;
  className?: string;
  /** Hint next/image about layout for correct responsive sizing. */
  sizes?: string;
  priority?: boolean;
}

/** Image-centric editorial product card used across grids. */
export function ProductCard({
  product,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: ProductCardProps) {
  const href = `/product/${product.slug}`;
  const image = product.images[0];

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-lg border border-border bg-card editorial-shadow-hover",
        className,
      )}
    >
      <Link
        href={href}
        className="relative block aspect-[4/5] overflow-hidden bg-surface-alt"
      >
        {image && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.badge && (
          <ProductBadge badge={product.badge} className="absolute left-3 top-3" />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <span className="text-xs text-muted-foreground">{product.brand}</span>
        )}
        <h3 className="mt-0.5 font-heading text-sm font-semibold leading-snug text-foreground">
          <Link href={href} className="hover:text-brand">
            {product.name}
          </Link>
        </h3>

        {product.rating != null && (
          <Rating
            value={product.rating}
            reviewCount={product.reviewCount}
            className="mt-2"
          />
        )}

        <div className="mt-3 flex items-end justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          <AddToCartButton product={product} variant="icon" />
        </div>
      </div>
    </article>
  );
}
