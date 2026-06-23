import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Editorial button-styled link. The shadcn Button is intentionally compact;
 * this gives the larger, squarer CTA buttons the ArtShopNG design calls for.
 */
const buttonLinkVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-brand text-brand-foreground hover:bg-brand-dark",
        gold: "bg-gold text-gold-foreground hover:brightness-95",
        outline:
          "border border-foreground/80 text-foreground hover:bg-foreground hover:text-background",
        ghost: "text-foreground hover:text-brand",
        "outline-light":
          "border border-white text-white hover:bg-white hover:text-foreground",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonLinkProps
  extends React.ComponentProps<typeof Link>,
    VariantProps<typeof buttonLinkVariants> {}

export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonLinkVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonLinkVariants };
