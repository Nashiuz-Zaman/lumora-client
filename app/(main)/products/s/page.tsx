import { Metadata } from "next";
import { Suspense } from "react";
import { ProductSearchPage } from "@/_pages/product-search";

export const metadata: Metadata = {
  title: "Search Products - Lumora.com",
};

const ProductsSearchPage = () => {
  return (
    <Suspense>
      <ProductSearchPage />
    </Suspense>
  );
};

export default ProductsSearchPage;
