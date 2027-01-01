import { Suspense } from "react";
import { ProductSearchPage } from "./ProductSearchPage";

export const ProductSearchRoutePage = () => (
  <Suspense>
    <ProductSearchPage />
  </Suspense>
);
