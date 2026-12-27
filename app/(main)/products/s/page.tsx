import { Suspense } from "react";
import { ProductSearchPage } from "@/_pages/product-search";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Results | Lumora",
  description: "Browse and search our collection of high-quality products. Find the best tech and lifestyle essentials at Lumora.",
  robots: {
    index: false,
    follow: true,
  },
};

const ProductsSearchPage = () => {
  return (
    <Suspense>
      <ProductSearchPage />
    </Suspense>
  );
};

export default ProductsSearchPage;
