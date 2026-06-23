import Image from "next/image";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/shared/button-link";

const IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD8Qg_qeNFPHYXpvDUYuz9C6bp5zZ2IIBRie3HATiLRa6oLFJEInIdcif3at039P9vBCMMZVjOKA1Ad1T3FDtY2gQzmEzAyqxBsGher9OB0ziGUyZMW0OkPZstJ6FdnaPhnUBKdtFiJfHejpMMU8iIE7Ab_EVLQYKikiR1LgwrNDZ4v5B54HFl2vclZfBWJtHTwBbLoR8vhp1Jb4t_fCrJ4Jhdpp5QdKycXHu3Wmw_QesnYWDnCBmANkZdpYv3DqBIlLXo0SfH26w";

export function CommunityShowcase() {
  return (
    <section className="bg-card py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-alt">
            <Image
              src={IMAGE}
              alt="Artist Tunde Adeyemi in his studio with a finished painting"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="label-track text-xs font-semibold text-brand">
              Community Showcase
            </span>
            <blockquote className="mt-5 font-heading text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              &ldquo;ArtShopNG didn&apos;t just sell me paint — they gave me a
              community that takes my craft as seriously as I do.&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="font-semibold">Tunde Adeyemi</p>
              <p className="text-sm text-muted-foreground">
                Contemporary Painter · Ibadan
              </p>
            </div>
            <ButtonLink
              href="/community"
              variant="outline"
              size="md"
              className="mt-8"
            >
              Meet the Collective
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
