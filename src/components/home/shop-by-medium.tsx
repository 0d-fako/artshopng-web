import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Category } from "@/lib/types";

export function ShopByMedium({ categories }: { categories: Category[] }) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Browse the Catalogue"
            title="Shop by Medium"
            description="Find exactly what your practice needs, organised the way artists think."
          />
          <Link
            href="/shop"
            className="label-track text-xs font-semibold text-brand hover:underline"
          >
            View All Categories
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group relative aspect-square overflow-hidden rounded-lg bg-surface-alt"
            >
              {category.image && (
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-heading text-base font-semibold text-white">
                  {category.name}
                </h3>
                <span className="text-xs text-white/70">
                  {category.count} products
                </span>
              </div>
            </Link>
          ))}

          {/* Journey helper card */}
          <Link
            href="/journey"
            className="group flex aspect-square flex-col justify-between rounded-lg bg-brand p-5 text-brand-foreground"
          >
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
            <div>
              <h3 className="font-heading text-lg font-semibold">
                Not Sure Where To Start?
              </h3>
              <p className="mt-1 text-sm text-brand-foreground/80">
                Take the journey finder.
              </p>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
