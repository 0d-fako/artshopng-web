import Link from "next/link";

import { cn } from "@/lib/utils";
import { buildHref } from "@/lib/query";
import type { Category } from "@/lib/types";

interface FilterSidebarProps {
  categories: Category[];
  current: Record<string, string | undefined>;
}

const BRANDS = ["Winsor & Newton", "Sennelier Paris", "Old Holland", "Schmincke"];

/** Category + brand filters. Category & brand are functional via the URL. */
export function FilterSidebar({ categories, current }: FilterSidebarProps) {
  const activeCategory = current.category;
  const activeBrand = current.search;

  return (
    <aside className="space-y-8">
      <div>
        <h3 className="label-track text-xs font-semibold text-foreground">
          Category
        </h3>
        <ul className="mt-4 space-y-1">
          <li>
            <Link
              href={buildHref("/shop", current, { category: undefined })}
              className={cn(
                "flex items-center justify-between rounded px-2 py-1.5 text-sm transition-colors hover:text-brand",
                !activeCategory
                  ? "font-semibold text-brand"
                  : "text-muted-foreground",
              )}
            >
              All Products
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={buildHref("/shop", current, { category: category.slug })}
                className={cn(
                  "flex items-center justify-between rounded px-2 py-1.5 text-sm transition-colors hover:text-brand",
                  activeCategory === category.slug
                    ? "font-semibold text-brand"
                    : "text-muted-foreground",
                )}
              >
                <span>{category.name}</span>
                <span className="text-xs">{category.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="label-track text-xs font-semibold text-foreground">
          Brand
        </h3>
        <ul className="mt-4 space-y-1">
          {BRANDS.map((brand) => (
            <li key={brand}>
              <Link
                href={buildHref("/shop", current, {
                  search: activeBrand === brand ? undefined : brand,
                })}
                className={cn(
                  "flex items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors hover:text-brand",
                  activeBrand === brand
                    ? "font-semibold text-brand"
                    : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex size-4 items-center justify-center rounded-sm border border-border",
                    activeBrand === brand && "border-brand bg-brand",
                  )}
                />
                {brand}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="label-track text-xs font-semibold text-foreground">
          Price Range
        </h3>
        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <span>₦5,000</span>
          <span>₦250,000+</span>
        </div>
        <div className="mt-2 h-1 rounded-full bg-surface-alt">
          <div className="h-full w-2/3 rounded-full bg-brand" />
        </div>
      </div>
    </aside>
  );
}
