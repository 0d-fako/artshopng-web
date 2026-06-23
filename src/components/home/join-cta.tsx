import { Container } from "@/components/layout/container";
import { Newsletter } from "@/components/shared/newsletter";

export function JoinCta() {
  return (
    <section className="bg-brand py-20 text-brand-foreground md:py-28">
      <Container className="flex flex-col items-center text-center">
        <span className="label-track text-xs font-semibold text-brand-foreground/70">
          The Creative Collective
        </span>
        <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          Join Nigeria&apos;s Creative Elite
        </h2>
        <p className="mt-4 max-w-xl text-brand-foreground/80">
          Get early access to new arrivals, artist grants, workshops, and
          stories from the studio — straight to your inbox.
        </p>
        <Newsletter className="mt-8 justify-center" />
      </Container>
    </section>
  );
}
