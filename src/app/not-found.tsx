import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/shared/button-link";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <span className="font-heading text-7xl font-bold text-brand">404</span>
      <div>
        <h1 className="font-heading text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back to creating.
        </p>
      </div>
      <div className="flex gap-3">
        <ButtonLink href="/" variant="primary">
          Back Home
        </ButtonLink>
        <ButtonLink href="/shop" variant="outline">
          Browse Shop
        </ButtonLink>
      </div>
    </Container>
  );
}
