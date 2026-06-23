import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  reviewCount?: number;
  className?: string;
  showCount?: boolean;
}

/** Star rating display (read-only). */
export function Rating({
  value,
  reviewCount,
  className,
  showCount = true,
}: RatingProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-3.5",
              i < Math.round(value)
                ? "fill-gold text-gold"
                : "fill-muted text-muted",
            )}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-muted-foreground">
          {value.toFixed(1)}
          {reviewCount != null && ` (${reviewCount})`}
        </span>
      )}
    </div>
  );
}
