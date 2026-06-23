import { cn } from "@/lib/utils";
import type { ProductBadge as BadgeType } from "@/lib/types";

const LABELS: Record<BadgeType, string> = {
  bestseller: "Bestseller",
  new: "New",
  sale: "Sale",
  bulk: "Bulk Option",
  premium: "Premium",
};

const STYLES: Record<BadgeType, string> = {
  bestseller: "bg-gold text-gold-foreground",
  new: "bg-brand text-brand-foreground",
  sale: "bg-destructive text-white",
  bulk: "bg-brand text-brand-foreground",
  premium: "bg-foreground text-background",
};

/** Small editorial product tag (Bestseller, Premium, etc.). */
export function ProductBadge({
  badge,
  className,
}: {
  badge: BadgeType;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "label-track inline-flex rounded-sm px-2.5 py-1 text-[10px] font-semibold",
        STYLES[badge],
        className,
      )}
    >
      {LABELS[badge]}
    </span>
  );
}
