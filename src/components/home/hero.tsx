import Image from "next/image";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/shared/button-link";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBcGjewvknTmV8SLqIq5GCDGliJRuKkwYESm_8kC_9428tcJPe5TJmMNmY3qFr7mJfssWe_or4zd5AKd-yivLGOTfsQHAdwVdUWB6RR-BFpG_aNS1naYwcd9_AxbpUmWUiPbmHJqNhOcuIYannu1PXRKdS_PUwzYPD0PeAmbDktFVhht8ekLa1motQ1IfA9cMA_pwh41a18RN86Dw-6becLcrpTin55dMqOOjKcUpyvlvar0dtVhL3CZdmYRnW7giMTevvVmZWw6g";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={HERO_IMAGE}
          alt="A bright, modern Nigerian art studio filled with premium supplies"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
      </div>

      <Container className="flex min-h-[78vh] flex-col justify-center py-24 text-white">
        <span className="label-track text-xs font-semibold text-white/80">
          Premium Art Supplies · Made for Nigeria
        </span>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          Nigeria&apos;s Home for Artists &amp; Creators
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">
          Studio-grade paints, professional tools, and a thriving creative
          community — curated for the next generation of African masters.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/shop" variant="primary" size="lg">
            Shop Supplies
          </ButtonLink>
          <ButtonLink href="/community" variant="outline-light" size="lg">
            Explore Community
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
