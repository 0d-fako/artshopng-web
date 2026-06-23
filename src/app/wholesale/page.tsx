import Image from "next/image";
import {
  ArrowRight,
  Banknote,
  BadgeCheck,
  FileText,
  Package,
  Truck,
  UserRound,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import { InquiryForm } from "@/components/wholesale/inquiry-form";

export const metadata = {
  title: "Wholesale for Creative Institutions",
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ4sRQ0pjF5ifjzZOHvcC4Rmks4sPEAgXhj6oXtX2dJrJYksV2BbmdvbX4nj1ch88UpcS32EbmcutjHntfY1JIDEMWZqnYBlm0kXn4dfz3dpIStvxGI_BjPTCCHr8_1nRxckHC_X6_0L91UA3NBTPIL7gj3SeHKVEt60GgNRP0-EzViPvbcrp5sAMnXWiBwPSzYGRXWhRpJOuwKNV5RyGvpwAdokZUJHYQCzsHOIUON8FT0sq1SZ7MbKNjIIafECxrbnc7CFPT1A";

const HERO_ALT =
  "A professional, bright, and expansive Nigerian university art studio filled with high-quality easels, stacks of premium canvases, and rows of vibrant acrylic paints. Large windows flood the space with soft natural light, highlighting the organized creative chaos of a high-end institution. The overall aesthetic is editorial, minimalist, and focuses on the high-quality professional art supplies available at wholesale, emphasizing ArtShopNG's brand colors of deep green and neutral whites.";

const BENEFITS = [
  {
    icon: Banknote,
    title: "Tiered Pricing",
    description:
      "Scalable discounts that grow with your institution's needs. The larger the order, the lower the unit cost.",
  },
  {
    icon: UserRound,
    title: "Dedicated Management",
    description:
      "Your personal account lead handles logistics, inventory forecasting, and expedited shipping.",
  },
];

const TIERS = [
  {
    category: "Premium Cotton Canvases (Bulk)",
    minimum: "24 Units",
    price: "₦12,500/unit",
    savings: "15% Savings",
  },
  {
    category: "Acrylic Series 7 — 500ml Tubes",
    minimum: "12 Units/Color",
    price: "₦8,200/unit",
    savings: "20% Savings",
  },
  {
    category: "Artist-Grade Graphite Set (12pc)",
    minimum: "50 Sets",
    price: "₦4,100/unit",
    savings: "25% Savings",
  },
  {
    category: "Studio Easel — H-Frame (Beechwood)",
    minimum: "5 Units",
    price: "₦85,000/unit",
    savings: "12% Savings",
  },
];

const SERVICE_POINTS = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description:
      "Optimized supply chain reaching all 36 states with art-specialized handling.",
  },
  {
    icon: FileText,
    title: "Flexible Billing",
    description:
      "LPO acceptance and credit terms available for verified educational institutions.",
  },
];

export default function WholesalePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[600px] items-center overflow-hidden md:min-h-[720px]">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <Container className="relative z-10 py-20">
          <div className="max-w-2xl border-l-4 border-brand bg-background/95 p-8 backdrop-blur-md md:p-10">
            <span className="label-track text-xs font-semibold text-brand">
              Institutional Wholesale
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Professional Supplies for Nigeria's Creative Institutions
            </h1>
            <p className="mt-5 text-base text-muted-foreground md:text-lg">
              Specialized wholesale solutions for schools, universities, NGOs,
              and studios. Elevate your creative output with bulk pricing on
              premium tools.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="#inquiry" variant="primary" size="lg">
                Request Wholesale Catalog
              </ButtonLink>
              <ButtonLink href="#inquiry" variant="outline" size="lg">
                Speak to an Agent
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Trusted by strip */}
      <section className="border-y border-border bg-surface-alt py-10">
        <Container>
          <p className="label-track text-center text-xs font-semibold text-muted-foreground">
            Trusted by Nigeria's Leading Institutions
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-70">
            <span className="h-8 w-32 rounded-sm bg-muted-foreground/15" />
            <span className="h-10 w-24 rounded-sm bg-muted-foreground/15" />
            <span className="h-8 w-40 rounded-sm bg-muted-foreground/15" />
            <span className="h-12 w-28 rounded-sm bg-muted-foreground/15" />
            <span className="h-9 w-36 rounded-sm bg-muted-foreground/15" />
          </div>
        </Container>
      </section>

      {/* Key benefits */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-stretch gap-6 md:grid-cols-12">
            <div className="flex flex-col gap-6 md:col-span-4">
              {BENEFITS.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="border border-border bg-card p-8 transition-shadow hover:shadow-sm"
                >
                  <div className="flex size-12 items-center justify-center rounded-sm bg-brand/10 text-brand">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
            <div className="md:col-span-8">
              <div className="relative flex h-full min-h-[400px] flex-col justify-end overflow-hidden border border-border bg-brand-dark p-10 text-brand-foreground md:p-12">
                <Package
                  className="absolute right-8 top-8 size-32 text-brand-foreground/10"
                  aria-hidden
                />
                <div className="relative z-10">
                  <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                    Custom Sourcing
                  </h2>
                  <p className="mt-4 max-w-lg text-brand-foreground/80 md:text-lg">
                    Can't find a specific medium or brand? Our global network
                    allows us to source specialized professional materials
                    directly for your unique curriculum requirements.
                  </p>
                  <a
                    href="#inquiry"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-gold hover:underline"
                  >
                    Learn About Sourcing
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Wholesale catalog preview table */}
      <section className="border-y border-border bg-surface-alt py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Catalog Preview"
              title="Wholesale Catalog Preview"
              description="A glimpse at our most requested institutional supplies."
            />
            <ButtonLink href="#inquiry" variant="gold" size="md">
              View Full Price List
            </ButtonLink>
          </div>
          <div className="mt-10 overflow-x-auto border border-border bg-card">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Product Category
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Minimum Order
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Base Price
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Wholesale Tier
                  </th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((tier) => (
                  <tr
                    key={tier.category}
                    className="border-b border-border last:border-0 transition-colors hover:bg-surface-alt"
                  >
                    <td className="px-6 py-5 font-semibold text-foreground">
                      {tier.category}
                    </td>
                    <td className="px-6 py-5 text-muted-foreground">
                      {tier.minimum}
                    </td>
                    <td className="px-6 py-5 text-foreground">{tier.price}</td>
                    <td className="px-6 py-5 font-bold text-brand">
                      {tier.savings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Inquiry */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 md:grid-cols-2 lg:gap-20">
            <div>
              <span className="label-track text-xs font-semibold text-brand">
                Partner With Us
              </span>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Partner with the Authority.
              </h2>
              <p className="mt-5 text-base text-muted-foreground md:text-lg">
                Submit an inquiry to receive a bespoke quote tailored to your
                institution's scale and creative specialty.
              </p>
              <div className="mt-10 space-y-8">
                {SERVICE_POINTS.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-brand/10 text-brand">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-base font-semibold text-foreground">
                        {title}
                      </h4>
                      <p className="mt-1 text-muted-foreground">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-brand/10 text-brand">
                    <BadgeCheck className="size-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-foreground">
                      Verified Trade Accounts
                    </h4>
                    <p className="mt-1 text-muted-foreground">
                      Dedicated onboarding for accredited schools, agencies, and
                      registered studios.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <InquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
