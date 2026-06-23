/**
 * Catalog service — the single boundary between the UI and the data source.
 *
 * Today it resolves from local mock data so the frontend runs with NO backend.
 * When the CMS/commerce API is ready, set `NEXT_PUBLIC_API_BASE_URL` and
 * implement the `fetch` branches; component code stays unchanged.
 */
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import type { Category, Product } from "@/lib/types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;
const USE_API = Boolean(API_BASE);

/** Simulates async data access so callers are already written for a real API. */
async function resolve<T>(value: T): Promise<T> {
  return value;
}

export interface ProductQuery {
  category?: string;
  search?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "bestsellers" | "newest";
  limit?: number;
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  if (USE_API) {
    const params = new URLSearchParams();
    if (query.category) params.set("category", query.category);
    if (query.search) params.set("search", query.search);
    if (query.sort) params.set("sort", query.sort);
    if (query.limit) params.set("limit", String(query.limit));
    const res = await fetch(`${API_BASE}/products?${params}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to load products");
    return res.json();
  }

  let result = [...products];

  if (query.category) {
    result = result.filter((p) => p.category === query.category);
  }
  if (query.search) {
    const q = query.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q),
    );
  }
  switch (query.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "bestsellers":
      result.sort(
        (a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0),
      );
      break;
    case "featured":
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }
  if (query.limit) result = result.slice(0, query.limit);

  return resolve(result);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (USE_API) {
    const res = await fetch(`${API_BASE}/products/${slug}`, {
      next: { revalidate: 60 },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Failed to load product");
    return res.json();
  }
  return resolve(products.find((p) => p.slug === slug) ?? null);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const featured = products.filter((p) => p.featured);
  const fill = products.filter((p) => !p.featured);
  return resolve([...featured, ...fill].slice(0, limit));
}

export async function getBestSellers(limit = 3): Promise<Product[]> {
  return getProducts({ sort: "bestsellers", limit });
}

export async function getRelatedProducts(slug: string): Promise<Product[]> {
  const product = products.find((p) => p.slug === slug);
  if (!product?.relatedSlugs) return resolve([]);
  const related = product.relatedSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));
  return resolve(related);
}

export async function getCategories(): Promise<Category[]> {
  if (USE_API) {
    const res = await fetch(`${API_BASE}/categories`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error("Failed to load categories");
    return res.json();
  }
  return resolve(categories);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<Category | null> {
  return resolve(categories.find((c) => c.slug === slug) ?? null);
}

/** Slugs of all products — used by generateStaticParams on the product route. */
export async function getAllProductSlugs(): Promise<string[]> {
  if (USE_API) return resolve([]); // build-time list comes from the API later
  return resolve(products.map((p) => p.slug));
}
