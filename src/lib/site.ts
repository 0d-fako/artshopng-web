/** Central site configuration: brand, routes, navigation, footer. */

export const siteConfig = {
  name: "ArtShopNG",
  tagline: "Nigeria's Home for Artists & Creators",
  description:
    "Premium art supplies, professional tools, and a creative community — built for Nigerian artists, creators, and institutions.",
  url: "https://artshopng.com",
  whatsapp: "https://wa.me/2340000000000",
  contactEmail: "hello@artshopng.com",
  social: {
    instagram: "https://instagram.com/artshopng",
    twitter: "https://twitter.com/artshopng",
    youtube: "https://youtube.com/@artshopng",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/** Primary header navigation. */
export const mainNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Learn", href: "/powering" },
  { label: "Community", href: "/community" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "About", href: "/about" },
];

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const footerNav: FooterColumn[] = [
  {
    title: "Shop",
    links: [
      { label: "Premium Supplies", href: "/shop" },
      { label: "Professional Tools", href: "/shop/professional" },
      { label: "Best Sellers", href: "/shop?sort=bestsellers" },
      { label: "Wholesale", href: "/wholesale" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Powering Creators", href: "/powering" },
      { label: "Community", href: "/community" },
      { label: "Find Your Journey", href: "/journey" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/about#contact" },
      { label: "Shipping & Returns", href: "/about#shipping" },
      { label: "Wholesale Inquiry", href: "/wholesale#inquiry" },
      { label: "FAQs", href: "/about#faqs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/about#privacy" },
      { label: "Terms of Service", href: "/about#terms" },
    ],
  },
];
