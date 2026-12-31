import { useCallback } from "react";
import { createOrderFromCart } from "@/entities/order";
import type { ICart, TPopulatedCartItem } from "@/entities/cart";
import type { ICustomerInfoFormValues } from "@/entities/order";

export const useOrderActions = () => {
  const createOrder = useCallback(
    (cart: ICart<TPopulatedCartItem>, customerInfo: ICustomerInfoFormValues) =>
      createOrderFromCart(cart, customerInfo),
    []
  );

  return { createOrderFromCart: createOrder };
};
