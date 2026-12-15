"use client";

import Image from "next/image";
import { formatPrice } from "@/shared/lib/utils";
import type { TPopulatedCartItem } from "@/entities/cart";

interface ITrackOrderTableProductRowProps {
  data: TPopulatedCartItem;
  isLastEl?: boolean;
}

export const TrackOrderTableProductRow = ({
  data,
  isLastEl,
}: ITrackOrderTableProductRowProps) => {
  const cellClasses = `text-sm font-medium px-4 py-3 flex items-center ${
    !isLastEl ? "border-b border-zinc-200" : ""
  }`;

  if (!data) return null;

  const price = data.variant.price;

  return (
    <>
      {/* Product Info */}
      <td className={cellClasses + " gap-4 first:pl-4! first:md:pl-6! first:lg:pl-8!"}>
        {data.product.defaultImage ? (
          <Image
            src={data.product.defaultImage}
            alt={data.product.title || "Product image"}
            width={80}
            height={80}
            className="w-12 md:w-16 lg:w-20 aspect-square object-contain rounded-md border border-zinc-200"
          />
        ) : (
          <div
            className="w-12 md:w-16 lg:w-20 aspect-square rounded-md border border-zinc-200"
            aria-hidden="true"
          />
        )}

        <div>
          <p className="font-semibold">{data.product.title}</p>
        </div>
      </td>

      {/* Price */}
      <td className={cellClasses}>
        {price === undefined ? "N/A" : formatPrice(price)}
      </td>

      {/* Quantity */}
      <td className={cellClasses}>x{data.quantity}</td>

      {/* Subtotal */}
      <td className={cellClasses + ' last:pr-4! last:md:pr-6! last:lg:pr-8!'}>
        {price === undefined
          ? "N/A"
          : formatPrice(price * data.quantity)}
      </td>
    </>
  );
};
