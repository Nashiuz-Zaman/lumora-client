"use client";

import { ReactNode } from "react";
import {
  useAddCouponToCartMutation,
  useAddItemToCartMutation,
  useClearCartMutation,
  useGetCartQuery,
  useRemoveCouponFromCartMutation,
  useRemoveItemFromCartMutation,
  useUpdateCartItemQtyMutation,
} from "@/features/manage-cart";
import { emptyCart } from "@/entities/cart";
import type {
  TCartResponse,
} from "@/entities/cart";
import type { IAddItemToCartRequest } from "@/features/add-product-to-cart";
import type { IAddCouponRequest } from "@/features/apply-coupon-to-cart";
import type {
  IRemoveCartItemRequest,
  IUpdateCartQtyRequest,
} from "@/features/manage-cart";
import { CartStateContext } from "@/entities/cart/client";
import type { ICartStateContext } from "@/entities/cart/client";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { showToast } from "@/shared/lib/utils";

export interface ICartStateProviderProps {
  children: ReactNode;
}

export const CartStateProvider = ({ children }: ICartStateProviderProps) => {
  const { isLoading, data } = useGetCartQuery();

  /* ---------------- MUTATIONS ---------------- */

  const [addItemToCart, { isLoading: adding }] = useAddItemToCartMutation();

  const [updateCartItemQty, { isLoading: updating }] =
    useUpdateCartItemQtyMutation();

  const [removeItemFromCart, { isLoading: removing }] =
    useRemoveItemFromCartMutation();

  const [clearCart, { isLoading: clearing }] = useClearCartMutation();

  const [addCouponToCart, { isLoading: applyingCoupon }] =
    useAddCouponToCartMutation();

  const [removeCouponFromCart, { isLoading: removingCoupon }] =
    useRemoveCouponFromCartMutation();

  /* ---------------- LOADING STATE ---------------- */

  const isCartMutating =
    adding ||
    updating ||
    removing ||
    clearing ||
    applyingCoupon ||
    removingCoupon;

  /* ---------------- TOAST ---------------- */

  const showCartUpdateSuccessToast = (result: TCartResponse) => {
    if (result?.success && result?.message) {
      showToast({
        message: result.message,
        position: "top-center",
      });
    }
  };

  /* ---------------- ACTIONS ---------------- */

  const addProductToCart = catchAsyncGeneral(async (args) => {
    const data = args?.data as IAddItemToCartRequest;
    const result = await addItemToCart(data).unwrap();
    showCartUpdateSuccessToast(result);
  });

  const updateCartItemQuantity = catchAsyncGeneral(async (args) => {
    const data = args?.data as IUpdateCartQtyRequest;
    const result = await updateCartItemQty(data).unwrap();
    showCartUpdateSuccessToast(result);
  });

  const removeCartItem = catchAsyncGeneral(async (args) => {
    const data = args?.data as IRemoveCartItemRequest;
    const result = await removeItemFromCart(data).unwrap();
    showCartUpdateSuccessToast(result);
  });

  const clearCartItems = catchAsyncGeneral(async () => {
    const result = await clearCart().unwrap();
    showCartUpdateSuccessToast(result);
  });

  const applyCoupon = catchAsyncGeneral(
    async (args) => {
      const data = args?.data as IAddCouponRequest;

      const result = await addCouponToCart(data).unwrap();
      showCartUpdateSuccessToast(result);
    },
    {
      handleError: "throw",
    },
  );

  const removeCoupon = catchAsyncGeneral(
    async () => {
      const result = await removeCouponFromCart().unwrap();
      showCartUpdateSuccessToast(result);
    },
    {
      handleError: "throw",
    },
  );

  const value: ICartStateContext = {
    cart: data?.data?.cart ?? emptyCart,
    isCartBusy: isLoading || isCartMutating,

    addProductToCart,
    updateCartItemQuantity,
    removeCartItem,
    clearCartItems,
    applyCoupon,
    removeCoupon,
  };

  return <CartStateContext value={value}>{children}</CartStateContext>;
};
