import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Leaf,
  Palette,
  Quote,
} from "lucide-react";

import { getBestSellers } from "@/services/catalog";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import { Newsletter } from "@/components/shared/newsletter";
import { ProductCard } from "@/components/shared/product-card";

export const metadata = {
  title: "Powering African Creativity",
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB_aQMpFsnB_PeEFbWMXYsi963kbIcbWjul5SxjfmV55wFV55eyk60JjagOzEYbKeGkCpQRtk14WqIM9rzBb25Q2GdZnI1Qk95X76psS46ciZ10PvA8SCaJb-xWb0lAf7akCHRRoWwBilvBWhw2sZ9_pAW_NVR-d8FXugv64L-OGgeWA__Gmd85d9TZJMFjlWbXZI-JPrWAD6CAbBS8epa-6bA0xoH_lSbzeeFyQZopyaU5qgph82Nf7UV9eANiCSabIhGn621Avw";

const MISSION_IMAGE_PRIMARY =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDeoOaztReuuOrNtoYS4dR2IDxnJRGBUBamA1SlPScDRzskccP8HoRHBJ4IimbMYSobJ_sBxAasRR3pmVtTsCPqBthEoSv-AWHEm1xjFfkdLZGLPBl8L5VuG2BNzM1V_-FiPDINDZHkayds0AQFTTI6R6qWmWzwxTVw_0C79vOiuINaQ5nltDHJM5snFAXBBxPT8zU2lji93sWIpph5cEjBSWMjfgq_LRMmQ4O1wBNoqFGf0VSFP44U72y5uSC-H1aDuZDzZQxjUg";

const MISSION_IMAGE_SECONDARY =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAZ0b0uCzEmr6b08MYeDq50SaLKH8RK3bQuQjhEuRscbRSeefACzTv-7XiROzPkoXqQM1V1pNY39CegRGfR1DigGHsN9OqyK2525OVC5F2ZfEhBiDkvR3QvsZFEO_WQvvpy1PHDZMX92KwR6RPXyHUo60IiUekcXXLCb-PpbxtsBbSaITFA0E4597Omo6BS4V7KooWHINjxwS0GAnd4gZUQxmWp-hxULShwO6G0mWG09-Hr9k-LDU8Z9u0TkHxldlTiwBJ-v-5Nqg";

const ARTIST_FEATURE_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCA_Oqi0CbEE4iOumq-NLue9VdTLc4FSl5TJoCRcAA6ALRgxY8K6G7H3JPQ-vb8w6kxC3cVlk1sKVAt5sH8N-Fg06Hra_zW_sSWfGXFApNk5p64jlJ_Qo-ZEkaxx7Q9F3k65862R4lMu7n4rw0QWieQi8zA-q9H88mA1-JuqC1tt0Ymr9Kd8bMtJ7ziklIFsACbra7GKcAHw-6TkHRl9TMjQDNWM8-hD3pJEoUJ32epAmvFGao4-idhoPKPbSZIDz1oxAp6_fjCDg";

const GALLERY_IMAGE_ONE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD1C4xgyO6V4Z-m4sP2PfdugjU63aWAS0pw5QCWTHmgGKktFdnrM6WzrieXiKWaUwY_MNKk7qhEoXxh9KDeShgwoqXgkxnv6TB10XxxmhemRraV910d_tToEuuHTT1CMH1peq-de0nCJlHoLRnenbvm0On3EFB-cx2xGjoZJgFLAjkim8mgscSMwDINHRT_Cz0pRYYC7YaGyZAFFx8KbBIld2fhdjpm651KK_1PwdCRXXdCFm7TZyAkdRPYA2SCg8fQUCUPqoXing";

const GALLERY_IMAGE_TWO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAxQ98UUUPZtGmEYx9NSTxJXLlrUFh50AlhqesIkBZ2loOvSt7kNyJ3geMPgaZVrRg45X6zVRJ_vms8mzw_pZWcpy-dOA3f3jZPKLNRJOVy6o7Ah4EmfDg2w_7l8zd6Y3Mu2mr7-rKiULkQiv_h2fltRe448d1-UqhAbwnra4YM9qAlPBhdqeEJLR1U1f7xfgZlHV0BzZxaEHpvwCBEjutthgKMobkHySlbM-6o-vhaX75vxV7t6nVh2h4bvObSdh-qHZUPHNJV3A";

const insights = [
  {
    icon: GraduationCap,
    label: "Expert Insight",
    title: "Choosing Your First Professional Palette",
    excerpt:
      "A working guide to building a versatile, archival color set without overspending — for artists scaling from hobby to profession.",
  },
  {
    icon: Leaf,
    label: "Creator Story",
    title: "Sustainable Art Practices",
    excerpt:
      "Ngozi Uzor on sourcing eco-friendly paper and non-toxic solvents in the Nigerian market.",
  },
  {
    icon: Palette,
    label: "Creator Story",
    title: "The Muralist Collective",
    excerpt:
      "How five artists from Ibadan transformed a community using wholesale supplies from ArtShopNG.",
  },
];

export default async function PoweringPage() {
  const bestSellers = await getBestSellers(4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-alt">
        <Container className="grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="flex flex-col gap-6 md:col-span-6">
            <span className="label-track text-xs font-semibold text-brand">
              The Professional Standard
            </span>
            <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Powering the Next Generation of African Creators
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Everything artists need to create, learn and thrive. From curated
              professional supplies to B2B logistics across West Africa.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <ButtonLink href="/shop" variant="primary" size="lg">
                Explore the Shop
              </ButtonLink>
              <ButtonLink href="/community" variant="outline" size="lg">
                Artist Resources
              </ButtonLink>
            </div>
          </div>
          <div className="relative md:col-span-6">
            <div className="absolute -right-8 top-1/2 -z-10 h-[110%] w-[115%] -translate-y-1/2 -rotate-3 rounded-xl bg-brand/5" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-lg editorial-shadow">
              <Image
                src={HERO_IMAGE}
                alt="A high-end, cinematic lifestyle portrait of a professional Nigerian artist in a sun-drenched Lagos studio. The artist, focused and inspired, works on a large canvas amidst a curated collection of professional oils, brushes, and creative tools. The lighting is soft and directional, highlighting the rich textures of the studio and the vibrant colors of the artist's palette. The aesthetic is modern, clean, and editorial, reflecting a premium creative environment."
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Brand strip */}
      <section className="border-y border-border bg-background py-12">
        <Container className="flex flex-col items-center">
          <p className="label-track mb-8 text-xs font-semibold text-muted-foreground">
            Shop Trusted Brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-muted-foreground">
            <span className="font-heading text-xl font-extrabold tracking-tight">
              Winsor &amp; Newton
            </span>
            <span className="font-heading text-xl font-bold">Daler-Rowney</span>
            <span className="font-heading text-xl font-semibold italic">
              Faber-Castell
            </span>
            <span className="font-heading text-xl font-bold">Mont Marte</span>
            <span className="font-heading text-xl font-medium tracking-[0.1em]">
              SAKURA
            </span>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="bg-card py-20 md:py-28">
        <Container className="grid items-center gap-12 md:grid-cols-12">
          <div className="order-2 flex flex-col gap-6 md:order-1 md:col-span-5">
            <SectionHeading
              eyebrow="Our Mission"
              title="Built for Nigeria's Creative Economy"
              description="We don't just sell paint; we fuel a movement. ArtShopNG is the bridge between world-class manufacturing and West African ingenuity. From Lagos to Abuja, we provide the infrastructure that turns creative passion into professional sustainability."
            />
            <div className="mt-2 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-brand pl-4">
                <span className="block font-heading text-3xl font-bold text-brand">
                  50k+
                </span>
                <span className="text-sm text-muted-foreground">
                  Artists Empowered
                </span>
              </div>
              <div className="border-l-2 border-brand pl-4">
                <span className="block font-heading text-3xl font-bold text-brand">
                  36
                </span>
                <span className="text-sm text-muted-foreground">
                  States Delivered
                </span>
              </div>
            </div>
          </div>
          <div className="relative order-1 h-[420px] md:order-2 md:col-span-7 md:h-[500px]">
            <div className="absolute right-0 top-0 z-20 h-[80%] w-[60%] overflow-hidden rounded-lg border-4 border-card editorial-shadow">
              <Image
                src={MISSION_IMAGE_PRIMARY}
                alt="A macro photography shot of thick, vibrant oil paint strokes on a heavy linen canvas. The texture of the impasto technique is clearly visible, with rich shades of deep forest green and ochre blending seamlessly. The lighting is crisp, emphasizing the ridges and peaks of the paint. The style is professional and highly detailed, conveying premium artistic quality."
                fill
                sizes="(min-width: 768px) 35vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 z-10 h-[70%] w-[55%] overflow-hidden rounded-lg editorial-shadow">
              <Image
                src={MISSION_IMAGE_SECONDARY}
                alt="A clean, minimalist shot of professional wooden artist palettes and natural bristle brushes neatly arranged on a concrete studio floor. Soft afternoon sunlight casts gentle shadows across the scene. The composition is balanced and editorial, emphasizing the craftsmanship and reliability of professional creative tools in a Nigerian studio context."
                fill
                sizes="(min-width: 768px) 30vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="absolute left-[28%] top-[26%] z-30 flex h-24 w-24 items-center justify-center rounded-lg bg-brand text-brand-foreground editorial-shadow">
              <Palette className="h-10 w-10" />
            </div>
          </div>
        </Container>
      </section>

      {/* Featured supplies — real products */}
      <section className="bg-background py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Curated Excellence"
              title="Weekly Best Sellers"
            />
            <Link
              href="/shop"
              className="label-track text-xs font-semibold text-brand hover:underline"
            >
              View All Supplies
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestSellers.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={i < 2}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Community showcase — artist of the month + creator stories */}
      <section className="bg-surface-alt py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Voices of the Movement"
            title="Community Showcase"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Artist of the month */}
            <article className="group relative h-[520px] overflow-hidden rounded-xl lg:col-span-7">
              <Image
                src={ARTIST_FEATURE_IMAGE}
                alt="A portrait of a contemporary Nigerian visual artist, the Artist of the Month, standing confidently next to their latest masterpiece in a professional Lagos gallery. The painting is a large, vibrant abstract work that blends traditional motifs with modern techniques. The artist is dressed in stylish, professional attire, and the overall mood is one of pride, success, and high-tier artistic achievement."
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white md:p-10">
                <span className="label-track text-xs font-semibold text-gold">
                  Artist of the Month
                </span>
                <h3 className="mt-2 font-heading text-4xl font-bold leading-none md:text-5xl">
                  Emeka Nwosu
                </h3>
                <p className="mt-4 flex max-w-lg items-start gap-2 text-base text-white/85">
                  <Quote className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  <span>
                    Having a reliable source for professional pigments in Lagos
                    has fundamentally changed how I scale my international
                    exhibitions.
                  </span>
                </p>
                <ButtonLink
                  href="/powering"
                  variant="outline-light"
                  size="md"
                  className="mt-6"
                >
                  Read Full Interview
                </ButtonLink>
              </div>
            </article>

            {/* Creator stories + gallery */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <article className="rounded-xl border border-border bg-card p-6 editorial-shadow-hover">
                <span className="label-track text-xs font-semibold text-brand">
                  Creator Story
                </span>
                <h4 className="mt-3 font-heading text-xl font-semibold text-foreground">
                  The Muralist Collective
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  How five artists from Ibadan transformed a community using
                  wholesale supplies from ArtShopNG.
                </p>
                <Link
                  href="/powering"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  Read Story <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
              <article className="rounded-xl border border-border bg-card p-6 editorial-shadow-hover">
                <span className="label-track text-xs font-semibold text-brand">
                  Creator Story
                </span>
                <h4 className="mt-3 font-heading text-xl font-semibold text-foreground">
                  Sustainable Art Practices
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ngozi Uzor on sourcing eco-friendly paper and non-toxic
                  solvents in the Nigerian market.
                </p>
                <Link
                  href="/powering"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  Read Story <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
              <div className="grid flex-1 grid-cols-2 gap-4">
                <div className="group relative aspect-square overflow-hidden rounded-lg bg-surface-alt">
                  <Image
                    src={GALLERY_IMAGE_ONE}
                    alt="A close-up shot of a contemporary African textile art piece, showcasing intricate patterns and rich, dyed colors. The lighting is soft and flattering, highlighting the handcrafted quality of the work. The aesthetic is sophisticated and professional."
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="group relative aspect-square overflow-hidden rounded-lg bg-surface-alt">
                  <Image
                    src={GALLERY_IMAGE_TWO}
                    alt="A sharp, detailed photograph of a bronze sculpture by a Nigerian artist, displayed on a minimalist white pedestal in a well-lit gallery. The metallic texture and the artist's subtle tool marks are clearly visible, conveying a sense of high-end craftsmanship."
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Expert insights / articles */}
      <section className="bg-card py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Learn & Grow"
              title="Expert Insights"
              description="Practical guidance and creator journeys to help you build a sustainable practice."
            />
            <span className="hidden items-center gap-2 text-sm font-semibold text-brand md:inline-flex">
              <BookOpen className="h-4 w-4" /> From the ArtShopNG editors
            </span>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {insights.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col rounded-xl border border-border bg-background p-6 editorial-shadow-hover"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="label-track mt-5 text-xs font-semibold text-brand">
                    {item.label}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {item.excerpt}
                  </p>
                  <Link
                    href="/powering"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                  >
                    Read Story <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Wholesale / Newsletter CTA */}
      <section className="bg-brand-dark py-20 text-brand-foreground md:py-28">
        <Container className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              Elevate Your Institution
            </h2>
            <p className="mt-4 max-w-md text-base text-brand-foreground/80">
              Join our Wholesale Program for bulk pricing, logistics support, and
              dedicated account management for schools and galleries.
            </p>
            <ButtonLink
              href="/wholesale"
              variant="gold"
              size="lg"
              className="mt-8"
            >
              Explore Wholesale
            </ButtonLink>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="text-sm text-brand-foreground/80">
              Get expert insights and creator stories in your inbox.
            </p>
            <Newsletter
              placeholder="Enter your business email"
              cta="Join"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
