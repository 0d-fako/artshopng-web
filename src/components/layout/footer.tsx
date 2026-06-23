import Link from "next/link";
import { Camera, MessageCircle, Play } from "lucide-react";

import { footerNav, siteConfig } from "@/lib/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="font-heading text-xl font-bold text-brand">
              {siteConfig.name}
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Camera className="size-4" />
              </Link>
              <Link
                href={siteConfig.social.twitter}
                aria-label="Twitter"
                className="flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <MessageCircle className="size-4" />
              </Link>
              <Link
                href={siteConfig.social.youtube}
                aria-label="YouTube"
                className="flex size-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Play className="size-4" />
              </Link>
            </div>
          </div>

          {footerNav.map((column) => (
            <div key={column.title}>
              <h3 className="label-track text-xs font-semibold text-foreground">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. The Professional
            Authority in West African Creativity.
          </p>
          <p>Made in Lagos, Nigeria 🇳🇬</p>
        </div>
      </Container>
    </footer>
  );
}
