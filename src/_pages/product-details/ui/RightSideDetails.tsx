"use client";

import { useEffect, useState } from "react";

import { AccordionVertical } from "@/shared/ui/AccordionVertical";
import { RatingStars } from "@/shared/ui/RatingStars";
import { PriceDisplay } from "@/shared/ui/PriceDisplay";
import { AboutProduct } from "./AboutProduct";

// types
import type { IVariant } from "@/entities/product";
import type { IProductWithFullReviewsStats } from "@/entities/review";
import { useCartState } from "@/entities/cart/client";
import { AddProductToCart } from "@/features/add-product-to-cart";

interface IRightSideDetailsProps {
  data: IProductWithFullReviewsStats;
  isAddToCartDisabled?: boolean;
}

export const RightSideDetails = ({
  data,
  isAddToCartDisabled = false,
}: IRightSideDetailsProps) => {
  const [curProductVariant, setCurProductVariant] = useState<IVariant>();
  const [expanded, setExpanded] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const { addProductToCart, isCartBusy } = useCartState();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const { product, reviewStats } = data;

  if (!isClient) return null;

  return (
    <section className="flex flex-col gap-3">
      {/* Title and subtitle */}
      <div>
        <h2 className="text-2xl font-semibold leading-snug">{product.title}</h2>
        {product.subtitle && (
          <p className="text-sm text-zinc-500">{product.subtitle}</p>
        )}
      </div>

      {/* Ratings */}
      <div className="flex items-center gap-2 text-lg 2xl:text-xl">
        <RatingStars rating={reviewStats?.averageRating ?? 0} />
        <span className="text-base 2xl:text-lg text-zinc-600">
          {reviewStats?.totalReviews ?? 0} ratings
        </span>
      </div>

      {/* Price */}
      <PriceDisplay
        price={
          curProductVariant
            ? curProductVariant.price
            : product.defaultPrice
        }
        oldPrice={curProductVariant?.oldPrice}
        discountPercentage={curProductVariant?.discountPercentage}
        className="my-3"
      />

      {/* About Product */}
      {product.aboutProduct && (
        <>
          <AccordionVertical
            expanded={expanded}
            animate
            duration="250ms"
            previewHeight="8rem"
            className="mt-6 text-sm sm:text-base leading-relaxed"
          >
            <AboutProduct data={product.aboutProduct} />
          </AccordionVertical>

          <button
            type="button"
            className="mt-2 w-max underline cursor-pointer font-semibold"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show Less" : "Read More..."}
          </button>
        </>
      )}

      <AddProductToCart
        productId={product._id ?? ""}
        variants={product.variants}
        isLoading={isCartBusy}
        isDisabled={isAddToCartDisabled || !product._id}
        onAddToCart={(data) => addProductToCart({ data })}
        onVariantSelect={setCurProductVariant}
      />
    </section>
  );
};
