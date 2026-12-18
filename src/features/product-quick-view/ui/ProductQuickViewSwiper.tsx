"use client";

import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { CustomSwiper, type TCustomSwiperProps } from "@/shared/ui/CustomSwiper";
import { ProductCard } from "@/shared/ui/ProductCard";
import { ProductQuickViewButton } from "./ProductQuickViewButton";

interface IProductQuickViewSwiperProps {
  products: TProductWithMinimalReviewStats[];
  className?: string;
  navigation: TCustomSwiperProps<TProductWithMinimalReviewStats>["navigation"];
}

export const ProductQuickViewSwiper = ({
  products = [],
  className = "",
  navigation = {
    nextEl: ".custom-swiper-next",
    prevEl: ".custom-swiper-prev",
  },
}: IProductQuickViewSwiperProps) => {
  if (!products.length) return null;

  return (
    <CustomSwiper
      className={className}
      data={products}
      renderItem={(product) => (
        <ProductCard
          key={product._id}
          data={product}
          action={<ProductQuickViewButton product={product} />}
        />
      )}
      showNavigation
      navigation={navigation}
      spaceBetween={20}
      breakpoints={{
        640: { slidesPerView: 2 },
        856: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
        1700: { slidesPerView: 5 },
      }}
    />
  );
};
