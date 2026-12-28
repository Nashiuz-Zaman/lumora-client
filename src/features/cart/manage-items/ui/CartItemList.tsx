"use client";

import { CartItemCard } from "./CartItemCard";
import { CartIcon } from "@/shared/ui/icons/CartIcon";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { NoData } from "@/shared/ui/NoData";
import { useCartState } from "@/entities/cart";

export const CartItemList = () => {
  const { cart, updateCartItemQuantity, removeCartItem, isCartBusy } =
    useCartState();

  const cartItems = cart?.items || [];

  return (
    <div className="space-y-4 h-full flex flex-col">
      <div className="grow flex flex-col">
        {!cartItems.length && (
          <div className="grow min-h-80 lg:min-h-100 p-5 rounded-xl flex items-center justify-center">
            <div className="mb-16">
              <NoData
                text="Cart is empty"
                className="py-0! my-0! mb-4! pt-10"
              />
              <LinkBtn href="/products/s" className="primary-classes!">
                <CartIcon className="text-2xl" />
                Back to Shopping
              </LinkBtn>
            </div>
          </div>
        )}

        {cartItems?.length > 0 && (
          <div className="space-y-3">
            {cartItems?.map((item, i) => (
              <CartItemCard
                key={`key-${i}`}
                item={item}
                updateQuantity={updateCartItemQuantity}
                removeItem={removeCartItem}
                isCartMutating={isCartBusy}
              />
            ))}
          </div>
        )}

        {cartItems?.length > 0 && (
          <div className="mt-auto pt-6">
            <LinkBtn noPadding={true} className="text-primary">
              <CartIcon className="text-2xl" />
              Back to Shopping
            </LinkBtn>
          </div>
        )}
      </div>
    </div>
  );
};
