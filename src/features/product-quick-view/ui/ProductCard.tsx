"use client";

import Image from "next/image";
import Link from "next/link";
import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { formatPrice } from "@/shared/lib/utils";
import { RatingStars } from "@/shared/ui/RatingStars";
import { ProductQuickViewButton } from "./ProductQuickViewButton";

type TProductCardData = TProductWithMinimalReviewStats;

interface IProductCardProps {
  data: TProductCardData;
  className?: string;
}

export const ProductCard = ({
  data,
  className = "",
}: IProductCardProps) => {
  const {
    defaultImage,
    defaultPrice,
    defaultOldPrice,
    title,
    brand,
    slug,
    averageRating,
    totalReviews,
  } = data;
  const savings = defaultOldPrice
    ? Number(defaultOldPrice) - Number(defaultPrice)
    : 0;

  return (
    <Link href={`/products/${slug}`}>
      <div
        className={`group relative flex h-full! cursor-pointer flex-col rounded-xl border border-transparent p-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-zinc-200 hover:shadow-xl hover:shadow-zinc-950/5 ${className}`}
      >
        {/* Discount badge */}
        {savings > 0 && (
          <span className="absolute top-0 left-1 bg-green-600 text-zinc-50 text-xs font-semibold px-2 py-1 rounded-sm shadow-sm">
            Save {formatPrice(savings)}
          </span>
        )}

        {/* Product Image */}
        <div className="mx-auto mt-3 mb-3.5 h-28! aspect-square!">
          {defaultImage && (
            <Image
              src={defaultImage}
              alt={title as string}
              width={200}
              height={200}
              priority={false}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}
        </div>

        {/* Title */}
        <div className="mb-2 grow">
          <p
            title={title}
            className="line-clamp-2 text-center text-sm font-medium text-zinc-700 transition-colors duration-200 group-hover:text-primary sm:text-base"
          >
            {title}
          </p>
        </div>

        {/* Rating row */}
        <div className="mt-auto">
          <div className="flex items-center mt-auto justify-center gap-1 text-zinc-500 mb-2">
            <RatingStars
              rating={averageRating ?? 0}
              className="text-yellow-400"
            />
            <span>({totalReviews})</span>
          </div>

          {/* Pricing */}
          <div className="flex justify-center items-center gap-3 mb-2">
            <span className="font-bold text-base sm:text-lg">
              {formatPrice(defaultPrice!)}
            </span>

            {defaultOldPrice !== 0 && (
              <span className="line-through text-sm text-zinc-400 sm:text-base">
                {formatPrice(defaultOldPrice)}
              </span>
            )}
          </div>

          {/* Brand */}
          <div
            title="Brand"
            className="text-center text-xs sm:text-sm text-zinc-500 mb-4 font-medium capitalize"
          >
            {brand}
          </div>

          <ProductQuickViewButton product={data} />
        </div>
      </div>
    </Link>
  );
};
