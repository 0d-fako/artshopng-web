import Image from "next/image";
import {
  MapPin,
  Target,
  Heart,
  Sparkles,
  Truck,
  Mail,
  Phone,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import { Newsletter } from "@/components/shared/newsletter";
import { FaqAccordion } from "@/components/about/faq-accordion";

export const metadata = {
  title: "About ArtShopNG | Founded in Lagos, Built for Africa",
};

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD-fzrsKk3mDrl6W5xyr-ZjdHArFKOiFlzWPVQcGaVOQQreN6uQ_JD1TjgTWxUByU6OR8Mo5_0wsoMTDc6SNX40plA_Wx8Ns02I2-O7z3J6LG0TdKIvwL3YGLYcVyWSDsZH4KRvPj1VAwWd60Bd3m5U4fxDhNUo16s9X-UXTNKWJGesgofwAkp6WMY__x3dlen5mCfCrfozeAmEGmF27Ynl9Grjab9yKffRtaNsePmVhz2HF0NiddrTXsXnKL7dZUNoP4MV1Eh49g";

const STORY_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDrO6y3P9hrZ8X1wv_7QCWeD0kii75OmWVAr9XA0RLiLRLGr7AY8RfI_RIVEzBOQtHzSIIruf2TbEgLQDPxw1ZlssFagJxsTkVbPTcmdGIRsQWqNWCe01sMUj1LFi67P4x_cb_tXWZKVxaXYWO8SLexhmw7r4haCcK6lU72uIGcEJGBl8EoGlkhfIkgK6WJ724rP68bN7isjXPKrG7SRetJGvp3AppcK585WRDP_GbGylCy3wsjrN90Oj9-LmAZn_gfk0XyJ5KL1g";

const STORY_IMAGE_ALT =
  "An editorial close-up shot of a local Lagosian artist's hands meticulously mixing vibrant emerald green and golden pigments on a wooden palette. The lighting is focused and dramatic, highlighting the texture of the paint. The scene represents professional craftsmanship and the high-quality materials supplied by ArtShopNG, captured in a minimalist, gallery-like style.";

const HERO_IMAGE_ALT =
  "A cinematic, wide-angle photograph of the original ArtShopNG studio in Lagos, Nigeria. The space is flooded with warm, natural afternoon sunlight streaming through industrial windows. Founders are seen in the distance, engaged in a collaborative discussion over architectural blueprints and high-quality art supplies. The aesthetic is clean, sophisticated, and editorial, with a palette of soft neutrals and deep forest greens.";

const values = [
  {
    icon: MapPin,
    title: "Rooted in Africa",
    description:
      "Born in Yaba, built for the continent. Every product is curated for West African artists, climates, and ambitions.",
  },
  {
    icon: Target,
    title: "Accessibility First",
    description:
      "We bridge global supply chains and local talent so quality tools are never a luxury reserved for the few.",
  },
  {
    icon: Heart,
    title: "Investing in Creators",
    description:
      "We don't just sell tools; we invest in the hands that use them — from hobbyists to professional muralists.",
  },
  {
    icon: Sparkles,
    title: "Uncompromising Quality",
    description:
      "Professional-grade pigments, precision instruments, and materials we'd stake our own work on.",
  },
];

const timeline = [
  {
    year: "2017",
    title: "The First Studio",
    description:
      "Opened our doors in Yaba, Lagos, serving as a hub for the local creative community.",
  },
  {
    year: "2019",
    title: "National Expansion",
    description:
      "Launched our digital platform, delivering to all 36 states in Nigeria for the first time.",
  },
  {
    year: "2021",
    title: "Art Educator Program",
    description:
      "Partnered with 50+ schools to provide discounted high-quality supplies for students.",
  },
  {
    year: "Today",
    title: "Pan-African Hub",
    description:
      "Serving West Africa from our centralized logistics hub with over 10,000 professional products.",
  },
];

const stats = [
  {
    value: "12K+",
    label: "Artists Served",
    description:
      "From hobbyists to professional muralists across the continent.",
  },
  {
    value: "150+",
    label: "Schools Supported",
    description:
      "Providing the infrastructure for the next generation of talent.",
  },
  {
    value: "400+",
    label: "Projects Enabled",
    description:
      "Community murals, workshops, and exhibitions powered by us.",
  },
];

const faqs = [
  {
    question: "What kind of products does ArtShopNG sell?",
    answer:
      "We stock over 10,000 professional-grade products — paints, canvases, precision tools, drawing media, resin kits, and curated supply bundles for schools and studios.",
  },
  {
    question: "Do you ship across Nigeria and West Africa?",
    answer:
      "Yes. We deliver to all 36 states in Nigeria from our centralized logistics hub, with growing coverage across West Africa including Accra.",
  },
  {
    question: "Do you offer discounts for schools and institutions?",
    answer:
      "Absolutely. Through our Art Educator Program we partner with schools to provide discounted, high-quality supplies for students. Reach out via our contact details below to get started.",
  },
  {
    question: "Can I become a wholesale or trade partner?",
    answer:
      "We work with artists, educators, and wholesale partners across the continent. Visit our Wholesale page to explore bulk pricing, artist grants, and exhibition support.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden md:min-h-[80vh]">
        <div className="absolute inset-0 -z-10">
          <Image
            src={HERO_IMAGE}
            alt={HERO_IMAGE_ALT}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <Container className="py-24 text-white">
          <span className="label-track text-xs font-semibold text-white/80">
            Our Story &amp; Mission
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Founded in Lagos, Built for Africa.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            What began as a single studio in Yaba has grown into West
            Africa&apos;s premier destination for professional art supplies and
            creative infrastructure.
          </p>
        </Container>
      </section>

      {/* Our Story — asymmetric */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <SectionHeading
                eyebrow="Our Narrative"
                title="A vision to democratize creativity."
              />
              <div className="mt-6 space-y-5 text-base text-muted-foreground md:text-lg">
                <p>
                  In 2017, the creative pulse of Lagos was vibrant but stifled.
                  Quality canvases, professional-grade pigments, and precision
                  tools were luxuries available only to those with international
                  travel budgets.
                </p>
                <p className="text-base">
                  ArtShopNG was born in a small studio with a simple, defiant
                  goal: to ensure that the next generation of African masters
                  didn&apos;t have to look outside the continent for the tools to
                  tell their stories. We spent our first year hand-curating sets
                  for local schools and artists, building a foundation of trust
                  that remains our strongest asset today.
                </p>
              </div>
            </div>
            <div className="relative md:col-span-6 md:col-start-7">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-alt editorial-shadow">
                <Image
                  src={STORY_IMAGE}
                  alt={STORY_IMAGE_ALT}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 bg-brand p-6 text-brand-foreground md:absolute md:-bottom-10 md:-left-10 md:mt-0 md:max-w-xs md:rounded-lg md:editorial-shadow">
                <p className="font-heading text-lg font-medium leading-snug">
                  &ldquo;We don&apos;t just sell tools; we invest in the hands
                  that use them.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="bg-card py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <span className="label-track text-xs font-semibold text-gold">
            The Mission
          </span>
          <blockquote className="mt-6 max-w-3xl font-heading text-2xl font-medium italic leading-snug tracking-tight text-foreground md:text-3xl">
            &ldquo;Supporting artists, schools, and creative communities across
            Africa through accessibility and innovation.&rdquo;
          </blockquote>
          <div className="mt-8 h-1 w-24 bg-brand" />
          <p className="mt-8 max-w-2xl text-base text-muted-foreground md:text-lg">
            We believe that creativity is a fundamental human right. By bridging
            the gap between global supply chains and local talent, we empower
            thousands of creators to focus on their craft rather than their
            constraints.
          </p>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="The values behind every order."
            description="Principles that have guided us from our first hand-curated set to a pan-African creative hub."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex flex-col rounded-lg border border-border bg-card p-8 editorial-shadow"
              >
                <div className="flex size-12 items-center justify-center rounded-full bg-brand/10">
                  <value.icon className="size-5 text-brand" />
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The Journey — timeline */}
      <section className="bg-surface-alt py-20 md:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Milestones"
            title="The Journey"
            className="mx-auto"
          />
          <ol className="mx-auto mt-14 max-w-3xl space-y-10 border-l border-border pl-8">
            {timeline.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[2.55rem] top-1 flex size-4 items-center justify-center">
                  <span className="size-2.5 rounded-full bg-brand ring-4 ring-surface-alt" />
                </span>
                <span className="label-track text-xs font-bold text-brand">
                  {item.year}
                </span>
                <h3 className="mt-1 font-heading text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Community Impact — stats */}
      <section className="bg-brand py-20 text-brand-foreground md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-5xl font-bold leading-none md:text-6xl">
                  {stat.value}
                </div>
                <div className="label-track mt-4 text-xs font-semibold text-brand-foreground/70">
                  {stat.label}
                </div>
                <p className="mx-auto mt-4 max-w-xs text-sm text-brand-foreground/80">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Join CTA */}
      <section className="py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Join the creative movement.
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            Whether you&apos;re an artist, educator, or wholesale partner,
            there&apos;s a place for you in our story.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/shop" variant="primary" size="lg">
              Explore the Shop
            </ButtonLink>
            <ButtonLink href="/wholesale" variant="outline" size="lg">
              Become a Partner
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 bg-card py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <SectionHeading
                eyebrow="Get in Touch"
                title="Contact us"
                description="Questions about products, schools partnerships, or your order? Our team in Lagos is here to help."
              />
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <Mail className="mt-1 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">
                      hello@artshopng.com
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="font-semibold text-foreground">Phone &amp; WhatsApp</p>
                    <p className="text-sm text-muted-foreground">
                      Mon–Sat, 9am–6pm WAT
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="font-semibold text-foreground">Studios</p>
                    <p className="text-sm text-muted-foreground">
                      Lagos · Abuja · Accra
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-background p-8 editorial-shadow">
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Stay in the loop
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Join our list for technique guides, artist stories, and early
                access to supply drops.
              </p>
              <Newsletter className="mt-6" cta="Subscribe" />
            </div>
          </div>
        </Container>
      </section>

      {/* Shipping & Returns */}
      <section id="shipping" className="scroll-mt-24 py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
            <SectionHeading
              eyebrow="Logistics"
              title="Shipping & returns"
              description="Reliable, nationwide delivery backed by a hassle-free returns policy."
            />
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Truck className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <h3 className="font-semibold text-foreground">
                    Nationwide delivery
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We ship to all 36 states in Nigeria from our centralized
                    logistics hub, with growing coverage across West Africa.
                    Delivery times and fees are calculated at checkout based on
                    your location.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 size-5 shrink-0 text-brand" />
                <div>
                  <h3 className="font-semibold text-foreground">
                    Easy returns
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Unused items in their original packaging may be returned
                    within 14 days of delivery. Damaged or incorrect items are
                    replaced at no cost — just reach out to our support team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-24 bg-surface-alt py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="center"
              eyebrow="Questions"
              title="Frequently asked questions"
              className="mx-auto"
            />
            <div className="mt-10">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* Privacy & Terms */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
            <div id="privacy" className="scroll-mt-24">
              <div className="flex size-12 items-center justify-center rounded-full bg-brand/10">
                <ShieldCheck className="size-5 text-brand" />
              </div>
              <h2 className="mt-6 font-heading text-2xl font-semibold text-foreground">
                Privacy policy
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                We collect only the information needed to process your orders and
                improve your experience — your name, contact details, and
                delivery address. We never sell your data, and your payment
                details are handled securely by our payment partners. For a full
                copy of our privacy practices, please contact our team.
              </p>
            </div>
            <div id="terms" className="scroll-mt-24">
              <div className="flex size-12 items-center justify-center rounded-full bg-brand/10">
                <FileText className="size-5 text-brand" />
              </div>
              <h2 className="mt-6 font-heading text-2xl font-semibold text-foreground">
                Terms of service
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                By using ArtShopNG you agree to purchase products for lawful use,
                to provide accurate order information, and to our shipping and
                returns terms outlined above. Prices and availability may change
                without notice. Continued use of the platform constitutes
                acceptance of these terms.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
