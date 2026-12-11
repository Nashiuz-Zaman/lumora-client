export interface IHomeProductCollectionConfig {
  id?: string;
  collectionSlug: string;
  title: string;
  tagline?: string;
  parentCategorySlug?: string;
  nextEl: string;
  prevEl: string;
}

export const homeProductCollections: IHomeProductCollectionConfig[] = [
  {
    collectionSlug: "top-selling-products-homepage",
    title: "Best Sellers",
    tagline: "Our best-sellers, loved by thousands.",
    nextEl: ".top-selling-products-homepage-next",
    prevEl: ".top-selling-products-homepage-prev",
  },
  {
    id: "fashion-accessories",
    collectionSlug: "fashion-accessories-homepage",
    title: "Fashion & Accessories",
    parentCategorySlug: "fashion-accessories",
    nextEl: ".fashion-accessories-homepage-next",
    prevEl: ".fashion-accessories-homepage-prev",
  },
  {
    id: "gaming-entertainment",
    collectionSlug: "gaming-entertainment-homepage",
    title: "Gaming & Entertainment",
    parentCategorySlug: "gaming-entertainment",
    nextEl: ".gaming-entertainment-homepage-next",
    prevEl: ".gaming-entertainment-homepage-prev",
  },
  {
    id: "mobile-phones-electronics",
    collectionSlug: "mobile-phones-electronics-homepage",
    title: "Mobile Phones & Electronics",
    parentCategorySlug: "mobile-phones-electronics",
    nextEl: ".mobile-phones-electronics-homepage-next",
    prevEl: ".mobile-phones-electronics-homepage-prev",
  },
  {
    id: "food-snacks",
    collectionSlug: "food-snacks-homepage",
    title: "Food & Snacks",
    parentCategorySlug: "food-snacks",
    nextEl: ".food-snacks-homepage-next",
    prevEl: ".food-snacks-homepage-prev",
  },
  {
    id: "kitchen-essentials",
    collectionSlug: "kitchen-essentials-homepage",
    title: "Kitchen Essentials",
    parentCategorySlug: "kitchen-essentials",
    nextEl: ".kitchen-essentials-homepage-next",
    prevEl: ".kitchen-essentials-homepage-prev",
  },
  {
    id: "home-appliances-essentials",
    collectionSlug: "home-appliances-essentials-homepage",
    title: "Home Appliances & Essentials",
    parentCategorySlug: "home-appliances-essentials",
    nextEl: ".home-appliances-essentials-homepage-next",
    prevEl: ".home-appliances-essentials-homepage-prev",
  },
  {
    id: "health-wellness",
    collectionSlug: "health-wellness-homepage",
    title: "Health & Wellness",
    parentCategorySlug: "health-wellness",
    nextEl: ".health-wellness-homepage-next",
    prevEl: ".health-wellness-homepage-prev",
  },
  {
    id: "outdoors",
    collectionSlug: "outdoors-homepage",
    title: "Outdoors",
    parentCategorySlug: "outdoors",
    nextEl: ".outdoors-homepage-next",
    prevEl: ".outdoors-homepage-prev",
  },
];

export const topBrandLogos = [
  "/logos/brand-logos/apple.png",
  "/logos/brand-logos/adidas.png",
  "/logos/brand-logos/campbell.png",
  "/logos/brand-logos/hp.png",
  "/logos/brand-logos/levis.png",
  "/logos/brand-logos/michaelkors.png",
  "/logos/brand-logos/nike.png",
  "/logos/brand-logos/prada.png",
  "/logos/brand-logos/rayban.png",
  "/logos/brand-logos/samsung.png",
  "/logos/brand-logos/dior.png",
  "/logos/brand-logos/starbucks.png",
] as const;
