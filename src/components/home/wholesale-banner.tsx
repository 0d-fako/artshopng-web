import Image from "next/image";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/shared/button-link";

const IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDBIrOUySGxu02m43F3IfUCHE0tlFel5_VCYkM6qEdVF0xAoX3W3WXjdo5dKsx-VHdRprh1vzcrlS1eCQICZ5GpiYPHY6SS_YenIfStJqtjLmHYggYySQoe9f3RDaafxqsmC6fNIdVZET4p_c-hILmGXpzCAKYZouOweAovO7orE4z-uoSgjuV2LJWLYkdEouyGg9tIRU1PWD0r0HsoT021fmf7OlVtNUCA-RR_VGNHT4__qjHdZGB0Et_DavGTDM7b63GDLs4QRQ";

export function WholesaleBanner() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-0 overflow-hidden rounded-2xl border border-border bg-foreground text-background md:grid-cols-2">
          <div className="p-10 md:p-14">
            <span className="label-track text-xs font-semibold text-gold">
              For Schools &amp; Institutions
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              Institutional Solutions
            </h2>
            <p className="mt-4 max-w-md text-background/70">
              Equip your studio, school, or organisation with reliable bulk
              supply, dedicated account management, and trade pricing.
            </p>
            <ButtonLink href="/wholesale" variant="gold" size="lg" className="mt-8">
              Explore Wholesale
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[360px]">
            <Image
              src={IMAGE}
              alt="A well-stocked institutional art studio"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
