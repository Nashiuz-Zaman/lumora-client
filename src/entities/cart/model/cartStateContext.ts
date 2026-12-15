"use client";

import { createContext } from "react";
import type { TPopulatedCart } from "./types";

export interface ICartStateContext {
  cart: TPopulatedCart;
  isCartBusy: boolean;
  addProductToCart: (args: {
    data: { productId: string; variantId: string; quantity: number };
  }) => Promise<unknown>;
  updateCartItemQuantity: (args: {
    data: { cartItemId: string; quantity: number };
  }) => Promise<unknown>;
  removeCartItem: (args: {
    data: { cartItemId: string };
  }) => Promise<unknown>;
  clearCartItems: () => Promise<unknown>;
  applyCoupon: (args: { data: { couponCode: string } }) => Promise<unknown>;
  removeCoupon: () => Promise<unknown>;
}

export const CartStateContext = createContext<ICartStateContext | undefined>(
  undefined,
);
