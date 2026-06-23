/** Formatting helpers shared across the storefront. */

const NGN = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/** Format a Naira amount, e.g. 45000 -> "₦45,000". */
export function formatPrice(amount: number): string {
  return NGN.format(amount);
}

/** Pluralize a word based on count, e.g. pluralize(2, "item") -> "items". */
export function pluralize(count: number, singular: string, plural?: string) {
  return count === 1 ? singular : plural ?? `${singular}s`;
}
