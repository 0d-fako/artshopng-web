/**
 * Domain models for the ArtShopNG storefront.
 *
 * These types are the contract between the UI and the data/services layer.
 * When the backend (CMS + payments) comes online, the `services/` layer is the
 * only place that needs to change — components keep consuming these shapes.
 */

export type CategoryTier = "premium" | "professional" | "general";

export interface Category {
  slug: string;
  name: string;
  description?: string;
  image?: string;
  /** Indicative product count, shown in filters. */
  count?: number;
  tier?: CategoryTier;
}

export type ProductBadge =
  | "bestseller"
  | "new"
  | "sale"
  | "bulk"
  | "premium";

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Price in Nigerian Naira (NGN), as a plain number. */
  price: number;
  /** Optional original price for sale display. */
  compareAtPrice?: number;
  /** Category slug (see Category.slug). */
  category: string;
  brand?: string;
  rating?: number;
  reviewCount?: number;
  badge?: ProductBadge;
  inStock: boolean;
  shortDescription: string;
  description?: string;
  images: ProductImage[];
  specs?: ProductSpec[];
  featured?: boolean;
  /** Slugs of related products, used on the product detail page. */
  relatedSlugs?: string[];
}

export interface CartLine {
  product: Product;
  quantity: number;
}

/** Editorial / CMS content — articles, stories, journey paths, etc. */
export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  readingTime?: string;
  author?: string;
}

export interface JourneyPath {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  href: string;
}
