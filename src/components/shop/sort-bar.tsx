import Link from "next/link";

import { cn } from "@/lib/utils";
import { buildHref } from "@/lib/query";

const SORTS: { label: string; value: string | undefined }[] = [
  { label: "Featured", value: undefined },
  { label: "Bestsellers", value: "bestsellers" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

interface SortBarProps {
  count: number;
  current: Record<string, string | undefined>;
}

export function SortBar({ count, current }: SortBarProps) {
  const activeSort = current.sort;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{count}</span>{" "}
        {count === 1 ? "product" : "products"}
      </p>
      <div className="flex flex-wrap items-center gap-1">
        <span className="mr-2 text-xs text-muted-foreground">Sort:</span>
        {SORTS.map((sort) => (
          <Link
            key={sort.label}
            href={buildHref("/shop", current, { sort: sort.value })}
            className={cn(
              "rounded px-3 py-1.5 text-xs font-medium transition-colors",
              (activeSort ?? undefined) === sort.value
                ? "bg-brand text-brand-foreground"
                : "text-muted-foreground hover:bg-surface-alt",
            )}
          >
            {sort.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
