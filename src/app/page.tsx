import { getCategories, getFeaturedProducts } from "@/services/catalog";
import { Hero } from "@/components/home/hero";
import { ValueProps } from "@/components/home/value-props";
import { ShopByMedium } from "@/components/home/shop-by-medium";
import { FeaturedProducts } from "@/components/home/featured-products";
import { WholesaleBanner } from "@/components/home/wholesale-banner";
import { CommunityShowcase } from "@/components/home/community-showcase";
import { JoinCta } from "@/components/home/join-cta";

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    getCategories(),
    getFeaturedProducts(4),
  ]);

  return (
    <>
      <Hero />
      <ValueProps />
      <ShopByMedium categories={categories} />
      <FeaturedProducts products={featured} />
      <WholesaleBanner />
      <CommunityShowcase />
      <JoinCta />
    </>
  );
}
