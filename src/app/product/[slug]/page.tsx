import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";

import {
  getAllProductSlugs,
  getProductBySlug,
  getRelatedProducts,
} from "@/services/catalog";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { ProductBadge } from "@/components/shared/product-badge";
import { Rating } from "@/components/shared/rating";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchase } from "@/components/product/product-purchase";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

const TRUST = [
  { icon: Truck, title: "Nationwide Delivery", note: "2–5 business days" },
  { icon: RotateCcw, title: "Easy Returns", note: "14-day return window" },
  { icon: ShieldCheck, title: "Authentic Stock", note: "Sourced & guaranteed" },
];

const REVIEWS = [
  {
    name: "Chidi Okonkwo",
    role: "Professional Painter, Lagos",
    quote:
      "The pigment load is exceptional — colours stay true even after months. This is my studio standard now.",
    rating: 5,
  },
  {
    name: "Amara Bello",
    role: "Art Lecturer, Abuja",
    quote:
      "I recommend these to all my students. Reliable consistency at a price that makes sense for Nigeria.",
    rating: 5,
  },
];

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(slug);

  return (
    <>
      <Container className="py-8 md:py-12">
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link href="/shop" className="hover:text-brand">
            Shop
          </Link>
          <ChevronRight className="size-3.5" />
          <Link
            href={`/shop?category=${product.category}`}
            className="capitalize hover:text-brand"
          >
            {product.category}
          </Link>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} />

          <div className="flex flex-col">
            {product.brand && (
              <span className="label-track text-xs font-semibold text-brand">
                {product.brand}
              </span>
            )}
            <div className="mt-2 flex items-start justify-between gap-4">
              <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                {product.name}
              </h1>
              {product.badge && <ProductBadge badge={product.badge} />}
            </div>

            {product.rating != null && (
              <Rating
                value={product.rating}
                reviewCount={product.reviewCount}
                className="mt-4"
              />
            )}

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {product.description ?? product.shortDescription}
            </p>

            <div className="mt-8">
              <ProductPurchase product={product} />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-border pt-8 sm:grid-cols-3">
              {TRUST.map(({ icon: Icon, title, note }) => (
                <div key={title} className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-brand" />
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="text-xs text-muted-foreground">{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Specs + reviews */}
      <section className="border-t border-border bg-card py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {product.specs && product.specs.length > 0 && (
            <div>
              <h2 className="font-heading text-2xl font-semibold">
                Technical Specifications
              </h2>
              <dl className="mt-6 divide-y divide-border">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between py-3"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div>
            <h2 className="font-heading text-2xl font-semibold">
              Artist Feedback
            </h2>
            <div className="mt-6 space-y-6">
              {REVIEWS.map((review) => (
                <figure
                  key={review.name}
                  className="rounded-xl border border-border bg-background p-6"
                >
                  <Rating value={review.rating} showCount={false} />
                  <blockquote className="mt-3 text-sm leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold">{review.name}</span>
                    <span className="text-muted-foreground"> · {review.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <Container className="py-16 md:py-24">
          <SectionHeading eyebrow="Pairs Well With" title="Complete Your Palette" />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
