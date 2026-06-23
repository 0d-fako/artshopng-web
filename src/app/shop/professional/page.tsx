import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { getProducts } from "@/services/catalog";
import { Container } from "@/components/layout/container";
import { ProductCard } from "@/components/shared/product-card";
import { ButtonLink } from "@/components/shared/button-link";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Professional Supplies",
  description:
    "Tools for the master craftsman — heavy-body acrylics, Kolinsky sable, archival papers and studio-grade essentials.",
};

const HERO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBmTms280spMWT_YyDC3ORptnbQZMUrolVIRAAUpiAY2UdUq-JHcXwNzuS-iaZjVHOddH2eD_mUsa3VEBebUjdZPQiOnDC3FrJz6hJWVM10T5vcx59xr0AtEDYWGM2HRSzA7YUe_wpnieUSBfoYLndP_8_8NmnvGQPvU5EaNMpot6gjIFh75Cvjt9O-dlPDw7yW5Fc26bmoOoBJxdgR0xEZl8bY2ZYtn46pY6wtXUKCQjN2FzvvK-HtD94rOz7OQ-aSJPfjRIn4lA";

export default async function ProfessionalShopPage() {
  const all = await getProducts({ sort: "price-desc" });
  // Professional tier: premium-badged items and pro-grade brands.
  const products = all.filter(
    (p) => p.badge === "premium" || /pro/i.test(p.brand ?? ""),
  );

  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src={HERO}
            alt="A professional artist's studio with master-grade supplies"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <Container className="py-24 md:py-32">
          <nav className="flex items-center gap-1.5 text-xs text-white/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href="/shop" className="hover:text-white">
              Shop
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white">Professional</span>
          </nav>
          <h1 className="mt-6 max-w-2xl font-heading text-4xl font-bold tracking-tight md:text-5xl">
            Tools for the Master Craftsman
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Studio-grade materials trusted by Nigeria&apos;s leading
            professionals — uncompromising performance, archival permanence.
          </p>
          <ButtonLink href="/shop" variant="outline-light" size="lg" className="mt-8">
            Browse Full Catalogue
          </ButtonLink>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <SectionHeading
          eyebrow="Professional Grade"
          title="Master-Series Essentials"
          description="A curated selection of the finest tools and materials for serious practice."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      </Container>
    </>
  );
}
