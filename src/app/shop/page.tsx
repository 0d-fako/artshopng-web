import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { getCategories, getProducts } from "@/services/catalog";
import type { ProductQuery } from "@/services/catalog";
import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/shared/product-card";
import { ButtonLink } from "@/components/shared/button-link";
import { FilterSidebar } from "@/components/shop/filter-sidebar";
import { SortBar } from "@/components/shop/sort-bar";

export const metadata: Metadata = {
  title: "Shop Premium Art Supplies",
  description:
    "Curated professional art supplies for the West African master artist — paints, brushes, canvas, paper and more.",
};

type SearchParams = Promise<{
  category?: string;
  sort?: string;
  search?: string;
}>;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const current = {
    category: sp.category,
    sort: sp.sort,
    search: sp.search,
  };

  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({
      category: sp.category,
      search: sp.search,
      sort: sp.sort as ProductQuery["sort"],
    }),
  ]);

  const activeCategory = categories.find((c) => c.slug === sp.category);
  const heading = activeCategory?.name ?? "Premium Art Supplies";

  return (
    <>
      {/* Hero band */}
      <section className="border-b border-border bg-card">
        <Container className="py-12 md:py-16">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/shop" className="hover:text-brand">
              Shop
            </Link>
            {activeCategory && (
              <>
                <ChevronRight className="size-3.5" />
                <span className="text-foreground">{activeCategory.name}</span>
              </>
            )}
          </nav>

          <div className="mt-6 max-w-2xl">
            <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
              {activeCategory ? heading : "Elevate Your Canvas"}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {activeCategory?.description ??
                "Curated professional tools for the West African master artist. From handmade pigments to cold-pressed papers, discover the authority in creative supplies."}
            </p>
          </div>
        </Container>
      </section>

      {/* Catalogue */}
      <Container className="grid gap-10 py-12 lg:grid-cols-[240px_1fr] lg:gap-14 md:py-16">
        <FilterSidebar categories={categories} current={current} />

        <div>
          <SortBar count={products.length} current={current} />

          {products.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <p className="text-lg font-medium">No products match your filters.</p>
              <ButtonLink href="/shop" variant="outline">
                Clear filters
              </ButtonLink>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
              {products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={i < 3}
                  sizes="(min-width: 1024px) 30vw, 50vw"
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
