"use client";

import Image from "next/image";
import { InputCheckbox } from "@/shared/ui/InputCheckbox";
import { IcfyIcon } from "@/shared/ui/IcfyIcon";
import { LinkBtnTrans } from "@/shared/ui/buttons/LinkBtnTrans";
import ColorBadge from "@/shared/ui/ColorBadge";
import {
  formatPrice,
  getStatusLabel,
  formatDateTime,
} from "@/shared/lib/utils";
import { getProductStatusTextColor } from "@/entities/order/lib/status-utils";
import { ProductStatus } from "@/entities/product";
import type { IProduct, TProductStatusValue } from "@/entities/product";
import type { TUseSelectableReturn } from "@/shared/lib";

interface IProductRowProps {
  productData: IProduct;
  isSelected: boolean;
  toggleSelectOne?: TUseSelectableReturn<IProduct, "_id">["toggleSelectOne"];
  isLastEl?: boolean;
}

const ProductRow = ({
  productData,
  isSelected,
  toggleSelectOne,
  isLastEl,
}: IProductRowProps) => {
  const cellClasses = `font-medium text-sm px-4 py-2 flex items-center group-hover:bg-zinc-100 ${
    !isLastEl ? "border-b border-zinc-200" : ""
  }`;

  if (!productData) return null;

  return (
    <>
      <td className={cellClasses + " !pl-4 !pr-2"}>
        <InputCheckbox
          checked={isSelected}
          onChange={() => toggleSelectOne?.(productData)}
        />
      </td>
      <td className={cellClasses}>
        <div className="w-full grid grid-cols-[0.2fr_0.8fr] gap-4 items-center">
          <Image
            src={productData.defaultImage || ""}
            alt="Product Image"
            width={400}
            height={500}
            className="object-contain w-full h-14"
          />
          <p title={productData.title} className="leading-relaxed line-clamp-2">
            {productData.title}
          </p>
        </div>
      </td>
      <td
        className={
          cellClasses +
          " " +
          getProductStatusTextColor(productData.status as TProductStatusValue)
        }
      >
        {getStatusLabel(
          productData.status as TProductStatusValue,
          ProductStatus,
        )}
      </td>
      <td className={cellClasses}>{productData.brand}</td>
      <td className={cellClasses}>{formatPrice(productData.defaultPrice ?? 0)}</td>
      <td className={cellClasses}>{productData.totalVariants}</td>
      <td className={cellClasses}>
        {productData.totalStock && productData.totalStock >= 20 ? (
          <ColorBadge className="bg-green-600">
            {productData.totalStock} in stock
          </ColorBadge>
        ) : productData.totalStock && productData.totalStock >= 1 ? (
          <ColorBadge className="bg-orange-500">
            {productData.totalStock} in stock
          </ColorBadge>
        ) : (
          <ColorBadge className="bg-red-600">No Stock</ColorBadge>
        )}
      </td>
      <td className={cellClasses}>
        {productData.updatedAt && formatDateTime(productData.updatedAt)}
      </td>
      <td className={cellClasses}>
        <div title="View Product" onClick={(event) => event.stopPropagation()}>
          <LinkBtnTrans target="_blank" href={`/products/${productData.slug}`}>
            <IcfyIcon className="text-xl text-primary" icon="ri:eye-fill" />
          </LinkBtnTrans>
        </div>
      </td>
    </>
  );
};

export default ProductRow;
