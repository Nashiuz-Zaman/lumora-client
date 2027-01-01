"use client";

import { useCartState } from "@/entities/cart";
import { CartIcon } from "@/shared/ui";
import { ButtonBtn } from "@/shared/ui";

export const ClearCartButton = ({ className }: { className?: string }) => {
  const { clearCartItems } = useCartState();

  return (
    <ButtonBtn noPadding={true} onClick={clearCartItems} className={className}>
      <CartIcon className="text-2xl" />
      Clear Cart
    </ButtonBtn>
  );
};
