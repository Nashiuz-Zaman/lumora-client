"use client";

import { useCallback, useState } from "react";
import type { IAddItemToCartRequest } from "../api/add-product-to-cart.types";
import type { IVariant } from "@/entities/product";
import { CartIcon } from "@/shared/ui/icons/CartIcon";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { QuantitySelector } from "@/shared/ui/QuantitySelector";
import { VariantSelector } from "@/shared/ui/VariantSelector";

interface IAddProductToCartProps {
  productId: string;
  variants: IVariant[];
  isLoading: boolean;
  isDisabled?: boolean;
  onAddToCart: (data: IAddItemToCartRequest) => void;
  onVariantSelect: (variant: IVariant | undefined) => void;
}

export const AddProductToCart = ({
  productId,
  variants,
  isLoading,
  isDisabled = false,
  onAddToCart,
  onVariantSelect,
}: IAddProductToCartProps) => {
  const [selectedVariant, setSelectedVariant] = useState<IVariant>();
  const [quantity, setQuantity] = useState(1);

  const handleVariantSelect = useCallback(
    (variant?: IVariant) => {
      setSelectedVariant(variant);
      onVariantSelect(variant);
      setQuantity(1);
    },
    [onVariantSelect],
  );

  const handleAddToCart = () => {
    if (!selectedVariant?._id) return;

    onAddToCart({
      productId,
      variantId: selectedVariant._id,
      quantity,
    });
  };

  return (
    <>
      {variants.length > 0 && (
        <VariantSelector
          variants={variants}
          onVariantSelect={handleVariantSelect}
        />
      )}

      <div className="mt-auto pt-6 flex items-center gap-4">
        <QuantitySelector
          quantity={quantity}
          min={1}
          max={selectedVariant?.stock}
          onIncrease={() => {
            if (selectedVariant) {
              setQuantity((current) =>
                Math.min(selectedVariant.stock, current + 1),
              );
            }
          }}
          onDecrease={() => {
            setQuantity((current) => Math.max(1, current - 1));
          }}
        />

        <ButtonBtn
          onClick={handleAddToCart}
          isLoading={isLoading}
          disabled={isDisabled || !selectedVariant?._id}
          className="success-classes py-2.5! gap-2! rounded-full!"
        >
          <CartIcon className="text-2xl" /> Add to cart
        </ButtonBtn>
      </div>
    </>
  );
};
