"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { LockIcon } from "@/shared/ui/icons/LockIcon";
import { formatPrice } from "@/shared/lib/utils";
import { useCartState } from "@/entities/cart";

export interface IOrderSummaryProps {
  promoCodeSlot?: ReactNode;
}

export const OrderSummary = ({ promoCodeSlot }: IOrderSummaryProps) => {
  const { cart } = useCartState();
  const pathname = usePathname();

  const hasItems = (cart?.items?.length ?? 0) > 0;
  const subtotal = cart?.subtotal ?? 0;
  const shippingFee = cart?.shippingFee ?? 0;
  const tax = cart?.tax ?? 0;
  const discount = cart?.discount ?? 0;
  const total = cart?.total ?? 0;

  return (
    <aside
      aria-label="Order Summary"
      className="bg-white rounded-xl shadow-sm border border-zinc-100 sticky top-6 overflow-hidden"
    >
      <div className="bg-linear-to-br from-primary to-purple-500 px-6 py-6 text-zinc-50">
        <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
        <p className="text-zinc-50 text-sm">Review your purchase</p>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500">Subtotal</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Shipping</span>
            <span className="font-medium text-secondary">
              {formatPrice(shippingFee)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Tax</span>
            <span className="font-medium">{formatPrice(tax)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-zinc-500">Discount</span>
            <span className="font-medium text-green-600">
              -{formatPrice(discount)}
            </span>
          </div>
        </div>

        {/* Promo Code (injected by the upper layer to avoid cross-feature imports) */}
        {promoCodeSlot}

        <div className="border-t border-zinc-200 pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-2xl font-bold" aria-live="polite">
              {formatPrice(total)}
            </span>
          </div>

          <p className="text-xs text-zinc-500 text-center">
            *Final price may vary based on your location
          </p>
        </div>

        {/* Show checkout button only if not already on /checkout */}
        {pathname === "/cart" && hasItems && (
          <div>
            <LinkBtn
              href="/checkout"
              className="primary-classes! rounded-full! mx-auto mt-4"
              aria-label="Proceed to secure checkout"
            >
              Secure Checkout
            </LinkBtn>

            <div className="text-center space-y-3 text-xs mt-4">
              <div className="flex items-center justify-center gap-1">
                <LockIcon className="text-xl" aria-hidden="true" />
                <span>SSL Secured Checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
