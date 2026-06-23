import Image from "next/image";
import { Pencil, Droplet, GraduationCap, Palette } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import { Newsletter } from "@/components/shared/newsletter";

export const metadata = { title: "Find Your Medium" };

const PAINTING_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCkTBqYpYITg2nMxFKWeN-C-uTsQcSppCbKGRjsftMYLCpQ9PgoI7P8itD-fQu9OZ5u0cEbZ8od367tA18y3uAautbP6KseJ3JOhTTaNqulgwUEnnVSI5Zw__SiMDJxwrn-rFXdaYNO4YlNMk-IP4kCC_Wmm6gF8UJ1Fwaljl3BGxEtHTCQXzycTeE0jzktidom_usOq6yS1a1pBTn5q6sT8_2hUTFmZIUq9GSMrVtWYs_dY8WYNCVEp1h1bGkny2RHGOrbjOBLfQ";

const COMMUNITY_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAW8QKa-SxPTFYosUsnvRlJf1eaV70xGcaw2GJh_ANe_S53yWukeVf16cXHRrMs7fP-9ofiQzv1n9fyNULB3383rHAqbTmbOY5icHffQueMjF5usYaqfz2I7EMIQACHKS0nxne1EBVd1RzRC50s6dx0teM2DQiJetbz-kvjiaClftf9v-onSn5X3ByKo8AyK6OBG2tO1pT3EA27la5bmPWeaT1jlGGW0ydqopCN21CUsRXPNMLBsDIJFEp8rOxZEpjcuog_hm7A8g";

export default function JourneyPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 md:pt-28">
        <Container>
          <div className="max-w-3xl">
            <span className="label-track text-xs font-semibold text-brand">
              Choose Your Creative Journey
            </span>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Find Your Medium.{" "}
              <span className="text-brand">Start Your Journey.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              Every masterpiece begins with a single brushstroke, a pencil mark,
              or a curated kit. Choose your path below and we&apos;ll provide the
              exact tools you need to succeed.
            </p>
          </div>
        </Container>
      </section>

      {/* Bento Grid Path Selection */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Painting (oversized primary) */}
            <article className="group relative col-span-1 overflow-hidden rounded-lg border border-border editorial-shadow transition-shadow duration-500 editorial-shadow-hover md:col-span-8">
              <Image
                src={PAINTING_IMAGE}
                alt="A professional artist's studio in Lagos with natural light streaming through large windows. Brushes are arranged neatly in jars, and a large canvas shows the beginning of an abstract oil painting with vibrant greens and earthy tones. The aesthetic is clean, sophisticated, and editorial, reflecting a premium Nigerian art shop."
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="relative z-10 flex min-h-[400px] flex-col justify-end bg-gradient-to-t from-background via-background/60 to-transparent p-8">
                <h2 className="font-heading text-3xl font-semibold text-foreground">
                  I Want To Learn Painting
                </h2>
                <p className="mt-3 max-w-md text-base text-muted-foreground">
                  From basic color theory to advanced brushwork. Our acrylic and
                  oil starter kits include professional-grade pigments sourced
                  for West African climates.
                </p>
                <ButtonLink
                  href="/shop?category=paints"
                  variant="primary"
                  size="md"
                  className="mt-6 w-fit"
                >
                  Explore Painting Kits
                </ButtonLink>
              </div>
            </article>

            {/* Drawing */}
            <article className="group col-span-1 flex flex-col justify-between rounded-lg border border-border bg-card p-8 editorial-shadow transition-shadow editorial-shadow-hover md:col-span-4">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-brand/10">
                  <Pencil className="size-5 text-brand" />
                </div>
                <h2 className="mt-6 font-heading text-2xl font-semibold text-foreground">
                  I Want To Learn Drawing
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Master anatomy and shading with our graphite and charcoal
                  sets. Perfect for illustrators and portrait artists.
                </p>
              </div>
              <ButtonLink
                href="/shop?category=drawing"
                variant="outline"
                size="md"
                className="mt-8 w-fit"
              >
                Get Drawing Guide
              </ButtonLink>
            </article>

            {/* Resin Art */}
            <article className="group col-span-1 flex flex-col justify-between rounded-lg border border-border bg-card p-8 editorial-shadow transition-shadow editorial-shadow-hover md:col-span-4">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-gold/15">
                  <Droplet className="size-5 text-gold" />
                </div>
                <h2 className="mt-6 font-heading text-2xl font-semibold text-foreground">
                  I Want To Learn Resin Art
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Dive into the world of fluid art. High-gloss, UV-resistant
                  resin kits designed for beautiful, long-lasting pours.
                </p>
              </div>
              <ButtonLink
                href="/shop?category=resin"
                variant="outline"
                size="md"
                className="mt-8 w-fit"
              >
                View Resin Starter
              </ButtonLink>
            </article>

            {/* School Supplies */}
            <article className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-alt p-8 editorial-shadow transition-shadow editorial-shadow-hover md:col-span-4">
              <div className="relative z-10">
                <h2 className="font-heading text-2xl font-semibold text-foreground">
                  I Need Supplies For School
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Verified bundles for Fine Art students in secondary and
                  tertiary institutions across Nigeria.
                </p>
              </div>
              <ButtonLink
                href="/shop?category=school"
                variant="outline"
                size="md"
                className="relative z-10 mt-8 w-fit"
              >
                Shop Student Bundles
              </ButtonLink>
              <GraduationCap className="pointer-events-none absolute -bottom-6 -right-6 size-40 text-foreground/5 transition-opacity group-hover:text-foreground/10" />
            </article>

            {/* Professional Artist */}
            <article className="group col-span-1 flex flex-col justify-between rounded-lg bg-brand-dark p-8 text-brand-foreground editorial-shadow transition-shadow editorial-shadow-hover md:col-span-4">
              <div>
                <div className="flex size-12 items-center justify-center rounded-full bg-white/10">
                  <Palette className="size-5 text-brand-foreground" />
                </div>
                <h2 className="mt-6 font-heading text-2xl font-semibold">
                  I Am A Professional Artist
                </h2>
                <p className="mt-3 text-base text-brand-foreground/85">
                  Apply for our Wholesale and Artist Grant program. Get bulk
                  pricing and exhibition support.
                </p>
              </div>
              <ButtonLink
                href="/wholesale"
                variant="gold"
                size="md"
                className="mt-8 w-fit"
              >
                Access Pro Portal
              </ButtonLink>
            </article>
          </div>
        </Container>
      </section>

      {/* Newsletter / Community Section (asymmetric) */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-alt md:aspect-video">
              <Image
                src={COMMUNITY_IMAGE}
                alt="Close-up shot of a hand sketching on high-quality cream-colored paper. The environment is a modern, minimalist studio with warm lighting and deep green accents. The pencils are professional-grade, and the atmosphere is one of intense focus and creative flow. Nigerian art culture inspiration."
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="State of Art"
                title="Join our Creative Community"
                description='Sign up for our monthly "State of Art" newsletter featuring technique guides, artist interviews from across West Africa, and early access to supply drops.'
              />
              <Newsletter
                className="mt-8"
                placeholder="you@example.com"
                cta="Subscribe Now"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
