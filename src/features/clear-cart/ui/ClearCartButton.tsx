"use client";

import { useCartState } from "@/entities/cart/client";
import { CartIcon } from "@icons/CartIcon";
import { ButtonBtnTrans } from "@buttons/ButtonBtnTrans";

export const ClearCartButton = ({ className }: { className?: string }) => {
  const { clearCartItems } = useCartState();

  return (
    <ButtonBtnTrans onClick={clearCartItems} className={className}>
      <CartIcon className="text-2xl" />
      Clear Cart
    </ButtonBtnTrans>
  );
};
