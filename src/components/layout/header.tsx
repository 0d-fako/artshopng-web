"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ShoppingCart, User } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav, siteConfig } from "@/lib/site";
import { useCart } from "@/store/cart";
import { useHasMounted } from "@/hooks/use-has-mounted";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "./container";

function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-heading text-xl font-bold tracking-tight text-brand",
        className,
      )}
      aria-label={`${siteConfig.name} home`}
    >
      {siteConfig.name}
    </Link>
  );
}

function CartButton() {
  const mounted = useHasMounted();
  const count = useCart((s) => s.count());
  return (
    <Button
      variant="ghost"
      size="icon"
      render={<Link href="/cart" aria-label="Cart" />}
      className="relative"
    >
      <ShoppingCart className="size-5" />
      {mounted && count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground">
          {count}
        </span>
      )}
    </Button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="glass-nav sticky top-0 z-50 w-full border-b border-border bg-background/80">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "label-track text-xs font-semibold transition-colors hover:text-brand",
                  isActive(item.href)
                    ? "text-brand"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            render={<Link href="/shop" aria-label="Search products" />}
            className="hidden sm:inline-flex"
          >
            <Search className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            render={<Link href="/about#contact" aria-label="Account" />}
            className="hidden sm:inline-flex"
          >
            <User className="size-5" />
          </Button>
          <CartButton />

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 gap-0">
              <SheetHeader className="border-b border-border">
                <SheetTitle className="text-brand">{siteConfig.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col p-2">
                {mainNav.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-muted",
                          isActive(item.href) && "text-brand",
                        )}
                      >
                        {item.label}
                      </Link>
                    }
                  />
                ))}
                <SheetClose
                  render={
                    <Link
                      href="/cart"
                      className="rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-muted"
                    >
                      Cart
                    </Link>
                  }
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
