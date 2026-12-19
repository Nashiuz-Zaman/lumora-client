"use client";

import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { ProductCard } from "@/shared/ui/ProductCard";
import { ProductQuickViewButton } from "./ProductQuickViewButton";

interface IQuickViewProductCardProps {
  data: TProductWithMinimalReviewStats;
  className?: string;
}

export const QuickViewProductCard = ({
  data,
  className,
}: IQuickViewProductCardProps) => (
  <ProductCard
    data={data}
    className={className}
    action={<ProductQuickViewButton product={data} />}
  />
);
