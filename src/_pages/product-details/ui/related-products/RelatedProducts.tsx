"use client";

import { TCustomSwiperProps } from "@/shared/ui/CustomSwiper";
import { ProductQuickViewSwiper } from "@/features/product-quick-view";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { RelatedProductsHeader } from "./RelatedProductsHeader";

interface IRelatedProductsProps {
  products: TProductWithMinimalReviewStats[];
  className?: string;
  navigation?: TCustomSwiperProps<TProductWithMinimalReviewStats>["navigation"];
}

export const RelatedProducts = ({
  products,
  className = "",
  navigation = {
    nextEl: ".custom-swiper-next",
    prevEl: ".custom-swiper-prev",
  },
}: IRelatedProductsProps) => {
  if (!Array.isArray(products) || products.length === 0) return null;

  return (
    <InnerContainer>
      <section className={`w-full ${className}`}>
        <RelatedProductsHeader navigation={navigation} />
        <ProductQuickViewSwiper navigation={navigation} products={products} />
      </section>
    </InnerContainer>
  );
};
