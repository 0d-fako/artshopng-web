import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ButtonLink } from "@/components/shared/button-link";
import { Newsletter } from "@/components/shared/newsletter";
import { SubmitWorkButton } from "@/components/community/submit-work-button";

export const metadata = {
  title: "Community Hub",
};

const ARTIST_OF_THE_MONTH = {
  name: "Akinola Olumide",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBQuH5n0X9IwW6LemoT2PJTNbdpV34yK9a_y6WC6K9rZo_cAjY-fCz2kIR7AUhhB_Rz7xoZepPWaCcbStXJJMmXTWz0xAGlQWVjtIyIWi2Llt9Hgp2SZlfuxoAnwfzdr2yPXBTmDoEqFKGKFUibBGqXrd33ehwElvvkjh5ypjSmXKYvNCOv7mUh_TTffJot7D0o-JCrG0osh4Nt5MtM6cNBFCywrdJvIV6WIauAHzhdDayMAX9r885f-a-qOBzq34-o78BPugvRAw",
  alt: "A professional high-fashion editorial portrait of a Nigerian male artist in his late 30s. He is standing in a brightly lit, minimalist white-walled art studio in Lagos. He wears a stylish, structured green linen tunic. Around him are large-scale abstract paintings with vibrant splashes of forest green and gold. The lighting is soft and natural, emphasizing the rich texture of his skin and the artistic atmosphere of the space.",
};

const GALLERY = [
  {
    caption: "Textile Art by Chioma N.",
    aspect: "aspect-[4/3]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAGl8adJDF8IfM2J2xubx23kCdUKefCi_29lXHmYz6iBViIEPFBebRNT-eo1uUO7R0ew7f5dUjWroGIGARcbhApUn8TIZhrxnXVW2KZViLlCr1iV2xWYLEy6EOokeCpDMOneHSwNP-ZN9luQxzWHHo0vOFau-6TMZuT0rC722hYW8JyXNtF9WT1TlC8rtUFZ27247GbLNZXzlH2pQceu_6fGmca1JOxOt4Xurh_oIEUyzbD3L88YQHKbrNnvdv-B01DNDfpCIW7MQ",
    alt: "A vibrant, detailed close-up of traditional West African fabric patterns being hand-painted onto a canvas. The colors include deep emerald greens, sunset oranges, and rich blacks. The style is modern editorial, with shallow depth of field focusing on the artist's brush stroke. Soft, warm natural light spills across the workspace.",
  },
  {
    caption: "Digital Futurism by Kola W.",
    aspect: "aspect-[3/5]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCCeY4PwjdLbCBTGSqpthMPPKFBrnCw489dlQfRMjknH54RUQmWjIvjy59TMobEAmiD5aMEoUsTRLSMzVwJaNhCLWWi_zMbNsPpJ-3ckn3Zj3LkiiiqlNUmZDh8hh6qRGS1sKr0ndC1Xjnb2xKP7yo4zpNKboa4iIr3ODunZCPtzPEc7zb8bNwWt2VwM9hij1dSmX_ryvIuFJq2415VtVVIfXBqwxxiYJPGzSi7CaxlWzt6hsocRoFrvGhz6w8sOJ1RHQGz9C1Wvg",
    alt: "A striking minimalist digital illustration of a Nigerian woman in a modern architectural setting. She is wearing a bold, geometric patterned gele. The background is a stark, clean off-white with sharp shadows. The color palette is limited to deep black, white, and a single accent of gold. The overall feel is high-end gallery aesthetic.",
  },
  {
    caption: "Modern Sculpture by Emeka A.",
    aspect: "aspect-square",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1lZtmDXQ0QThBg07brc2kVrPpYe3sTpJEoH1oJsv4ys0ZlZbf-TCQhFhXmD6ber1IRxUzEjCXZHjHsjEGRRkWiiR8_IgeUCiCTJ704yTBuLm3EvUFCZ-QsmHV9QNc_lMTmo6hh-Nb0dTabRAR_GRHw8Hx7pzo4lzYNLnnehxKVJzv6ecuvvme35F_IRVdUd16IiKiTRfkQLuLIYese9JcsAQThBtIDQshcTjCRF4ReyZQdLxLX2d7LYq7ZLodA4bj17oAtzaoqg",
    alt: "A beautifully captured ceramic sculpture with organic, flowing shapes, inspired by the Benin bronzes but with a modern, smooth white porcelain finish. The sculpture sits on a minimalist wooden pedestal against a neutral gray background. The lighting is dramatic, high-contrast chiaroscuro style, highlighting the elegant curves.",
  },
  {
    caption: "Indigo Series by Sarah J.",
    aspect: "aspect-[3/4]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD2TJQO4NWTGKe9245_9RtkoC6DXpQ_3kedbfkw4f-Bq0Zpgp66sHqIX7lP_tF6or7d1ITAJ1Wdy62ubY5ZV-_iSb3nS00IdlY3-DOjSjjLxQjxI9s0PSojGXjVHF6DncRHsDiEYMmwAzmhPcOHQx9s7GqtafTh-aF6LbBo9sRksN63Hqv4MoEjBo4q6ch4CjQ_Og_S3qRzI8ia8HjkWhwF_0UxXwrWM3WXoSw4QySCUgeOz_fSIeowoN8dqiuBtcJSRGO0JVTS1Q",
    alt: "An atmospheric photograph of a busy outdoor artist market in Abuja. The focus is on a rack of hand-dyed indigo textiles blowing gently in the breeze. The market stalls in the background are soft and blurred. The lighting is the golden hour of a tropical evening, casting a warm, glowing amber light over the entire scene.",
  },
  {
    caption: "Process Shot by David O.",
    aspect: "aspect-[4/5]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC80Q1bcsk6OExqLYL8WGzYvu67n2RtzgfhReKeZrybHxVapicvRo8wCiUWeclVpdZakhREvOvmuZncVB5CQQm2ihRUvaeAMTxXfXnXXX9bAfDTeKWAp1R82yuR5gqvMcAzD1WHwsJ1w1bh4L04CMoA9VUx2uoC9UgBbWg1zsUn44ZH7MW4nTQPtVMjPHSMSM_K8xzSZ_wpX3pj40gZafev4hUvo_P7rV5Vik_kLFrUbp7bo06Kv_DevwaoGare0uT2aEpanw32bQ",
    alt: "A macro photograph of oil paint being mixed on a wooden palette. Thick swirls of crimson, ochre, and deep blue are merging together. The texture of the paint is visceral and heavy. The lighting is crisp and clear, showing every fine detail of the pigment and the grain of the wood. Professional art photography style.",
  },
  {
    caption: "Street Pulse by Tobi E.",
    aspect: "aspect-[4/3]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCg6gCLE9V0UhemPPnTFxNmt-FEjOJUwU8aGwI2sU1Ds6OCjruS6kDqLkh8l7YwjArBq_7Y4ViKHFRkHaik7KwdgAgyHbBa8fXey1df1WNmEfJO_Lon3HM5sHAMYz3NrBY9pOmLoBaqpzAUqwrAxOp9CS-oWe5vIKfXzeXW8PvlRIPPonEle2pLx9guOZHojilw0r0fxkr7GOnfuMYVvsfHH3e3WJyJqBiNYVVQvvg6Y3lj7qufItD7prZJ2xRPsjsEHTpZY1t4ww",
    alt: "A modern street art mural on a concrete wall in Lagos. The mural depicts stylized local wildlife in a pop-art aesthetic with neon outlines. The colors are vibrant and saturated. The photograph is taken from a low angle, making the artwork look monumental against a clear blue sky.",
  },
];

const EVENTS = [
  {
    date: "OCT 24, 2024",
    title: "The Business of Art: Wholesaling 101",
    description:
      "Learn how to scale your creative practice for the global wholesale market with industry experts.",
    location: "LAGOS / ONLINE",
    href: "/wholesale",
  },
  {
    date: "NOV 02, 2024",
    title: "Adire Mastery Workshop",
    description:
      "A hands-on masterclass in traditional tie-dye techniques at our Lekki creative hub.",
    location: "LEKKI, LAGOS",
    href: "/powering",
  },
  {
    date: "DEC 15, 2024",
    title: "West African Creative Summit",
    description:
      "Our flagship annual gathering of artists, collectors, and wholesalers in Abuja.",
    location: "ABUJA",
    href: "/journey",
  },
];

const STORIES = [
  {
    eyebrow: "Entrepreneur Spotlight",
    title: "From Local Markets to London Galleries: Bisi's Journey",
    description:
      "Bisi shares how our wholesale mentorship program helped her secure her first international contract with a boutique London gallery.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBnynkZuuq7EDJyyqihEqAqMvusBBZU-P_nyJrer7r9GHGwXO-wfqbVavCRb8IN2XtF22YQFzTHLzVxRf9bwsBw-Pi552QrRTv4zxOud4c7lENSaYMC-nLUsgfQYI5RTzpQO9-NltjegQvQ4mxb2FH80jlIu9K7LlSoaXYBePJ0hphZJjG2oKCCqdR9RtzaOy8Gx5b30joqUk3JuM85OeYRwA00YJWGdr61-w7NbFY28iOyk7910zLXQSw0xHytMoof4Mbaes86zA",
    alt: "A cinematic shot of a young Nigerian woman smiling warmly as she sits in a bright, modern shop surrounded by colorful, hand-woven baskets. The shop has large glass windows looking out onto a lush green garden. The lighting is soft and airy, creating a sense of joy and entrepreneurial success. High-end lifestyle photography.",
  },
  {
    eyebrow: "Craft Revival",
    title: "Preserving the Benin Woodwork Legacy",
    description:
      "How a collective of 12 carvers used ArtShopNG to digitize their inventory and increase their monthly revenue by 300%.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9udyfOWEV6hGtt9OHT0DYv5s-gUuFQr9cPtwhrjFucdf7rFOWpG0Wj5qR1m95DFZSPgvTrQVw-ZQY3eGsTVWmgMrFyOP1oqiRmSs5deC-JyODqPQka-ncLH7P6e_21T6vLi1EGzah5Q4i4H-RvOSdcbDzwwp-Zh6a4yT7VWiDxJAlsff7_HW4UqkxlXWtntXUZcdyXxkSgD2TJlaOBa1uEWTEAcf5fwdkCOKmL1rY45nIQW4aa5U9Lq2e3R8TMOoxD2EjaDY7A",
    alt: "A focused close-up of a master woodworker in Benin City, his hands covered in fine sawdust as he carves intricate details into a large mahogany panel. The lighting is dramatic and moody, coming from a single overhead source, casting deep shadows and highlighting the texture of the wood and the artisan's skill.",
  },
];

export default function CommunityPage() {
  return (
    <>
      {/* Hero: Artist of the Month */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <span className="label-track text-xs font-semibold text-brand">
                Artist of the Month
              </span>
              <h1 className="mt-4 font-heading text-5xl font-bold leading-none tracking-tight text-foreground md:text-7xl">
                {ARTIST_OF_THE_MONTH.name}
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                A pioneer of contemporary Lagosian abstraction, Olumide&apos;s
                work bridges the gap between traditional Yoruba motifs and
                digital futurism. Based in the heart of Yaba, his latest
                collective &ldquo;Pulse of the Mainland&rdquo; has captured
                international acclaim.
              </p>
              <ButtonLink
                href="/powering"
                variant="primary"
                size="lg"
                className="group mt-8 uppercase tracking-wide"
              >
                Read the Full Interview
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
            </div>
            <div className="relative order-1 lg:order-2 lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-alt editorial-shadow">
                <Image
                  src={ARTIST_OF_THE_MONTH.image}
                  alt={ARTIST_OF_THE_MONTH.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-8 -left-8 -z-10 hidden size-48 rounded-full bg-brand/10 md:block" />
            </div>
          </div>
        </Container>
      </section>

      {/* The Creative Gallery: Masonry feed */}
      <section className="bg-surface-alt py-20 md:py-28">
        <Container>
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Live Feed"
              title="The Creative Gallery"
              description="Live feed of submissions from our community of creators."
            />
            <SubmitWorkButton className="shrink-0" />
          </div>
          <div className="gap-6 [column-count:1] md:[column-count:2] lg:[column-count:3]">
            {GALLERY.map((item) => (
              <figure
                key={item.caption}
                className="group mb-6 break-inside-avoid"
              >
                <div
                  className={`relative ${item.aspect} overflow-hidden rounded-xl bg-card`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Workshops & Events */}
      <section className="py-20 md:py-28">
        <Container>
          <h2 className="mb-12 border-b border-border pb-4 font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Upcoming Workshops &amp; Events
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.map((event) => (
              <article
                key={event.title}
                className="flex flex-col rounded-xl border border-border p-6 transition-colors hover:border-brand"
              >
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand">
                  <Calendar className="size-4" />
                  {event.date}
                </span>
                <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-foreground">
                  {event.title}
                </h3>
                <p className="mt-3 flex-grow text-sm text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <MapPin className="size-4" />
                    {event.location}
                  </span>
                  <Link
                    href={event.href}
                    className="text-sm font-semibold text-brand hover:underline"
                  >
                    Register
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Success Stories */}
      <section className="bg-surface-alt py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground md:text-3xl">
                Success Stories
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Discover how local Nigerian talent is reaching global storefronts
                through the ArtShopNG network.
              </p>
            </div>
            <div className="flex flex-col gap-12 lg:col-span-8">
              {STORIES.map((story) => (
                <Link
                  key={story.title}
                  href="/powering"
                  className="group grid grid-cols-1 gap-6 md:grid-cols-3"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-card md:col-span-1 md:aspect-auto">
                    <Image
                      src={story.image}
                      alt={story.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex flex-col justify-center md:col-span-2">
                    <span className="label-track text-xs font-semibold text-brand">
                      {story.eyebrow}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {story.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA: Join the Collective */}
      <section className="relative overflow-hidden bg-brand py-20 text-brand-foreground md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="absolute right-0 top-0 size-[500px] -translate-y-1/2 translate-x-1/2 rounded-full border-[40px] border-white" />
          <div className="absolute bottom-0 left-0 size-[300px] -translate-x-1/2 translate-y-1/2 rounded-full border-[20px] border-white" />
        </div>
        <Container className="relative z-10 flex flex-col items-center text-center">
          <h2 className="max-w-3xl font-heading text-4xl font-bold tracking-tight md:text-6xl">
            Your Creative Home Awaits.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-brand-foreground/90">
            Join 5,000+ Nigerian artists and wholesalers. Gain access to
            exclusive grants, international exhibitions, and our professional
            creative network.
          </p>
          <Newsletter
            className="mt-8 justify-center"
            placeholder="Enter your email"
            cta="Join"
          />
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <ButtonLink
              href="/journey"
              variant="gold"
              size="lg"
              className="uppercase tracking-wide"
            >
              Join the Collective
            </ButtonLink>
            <ButtonLink
              href="/powering"
              variant="outline-light"
              size="lg"
              className="uppercase tracking-wide"
            >
              Learn More
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
