import { Palette, Truck, Users } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

const VALUES = [
  {
    icon: Palette,
    title: "Curated Supplies",
    description:
      "Every product is vetted by working artists for quality, archival performance, and true colour.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description:
      "Fast, tracked delivery from Lagos to every state — your studio never has to wait.",
  },
  {
    icon: Users,
    title: "Built For Creators",
    description:
      "From students to institutions, we power the people shaping Nigeria's creative economy.",
  },
];

export function ValueProps() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why ArtShopNG"
          title="Built For Nigeria's Creative Economy"
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-10"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon className="size-6" />
              </div>
              <h3 className="mt-6 font-heading text-xl font-semibold">
                {title}
              </h3>
              <p className="mt-3 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
