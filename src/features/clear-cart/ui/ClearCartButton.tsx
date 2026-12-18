"use client";

import { useCartState } from "@/entities/cart/client";
import { CartIcon } from "@/shared/ui/icons/CartIcon";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";

export const ClearCartButton = ({ className }: { className?: string }) => {
  const { clearCartItems } = useCartState();

  return (
    <ButtonBtn noPadding={true} onClick={clearCartItems} className={className}>
      <CartIcon className="text-2xl" />
      Clear Cart
    </ButtonBtn>
  );
};
