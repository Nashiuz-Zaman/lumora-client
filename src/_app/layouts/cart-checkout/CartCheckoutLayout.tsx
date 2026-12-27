"use client";

import { StepIndicator } from "./StepIndicator";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { usePathname } from "next/navigation";
import { ClearCartButton } from "@/features/cart/clear-cart";
import { ApplyCouponToCart } from "@/features/cart/apply-coupon";
import { OrderSummary } from "@/features/checkout";
import { useCartState } from "@/entities/cart";

export const CartCheckoutLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { cart, isCartBusy } = useCartState();
  const pathname = usePathname();

  let title = "Your Cart";
  if (pathname.startsWith("/checkout")) {
    title = "Checkout";
  } else if (pathname.startsWith("/payment-result")) {
    title = "Payment";
  }

  return (
    <InnerContainer className="my-14">
      <div className="2xl:max-w-[85%] mx-auto px-4 py-6">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center grow justify-between pr-40">
              <div className="flex items-center gap-6">
                {/* Cart Heading */}
                <div className="shrink-0">
                  <h2 className="text-3xl font-medium mb-2">{title}</h2>

                  {pathname.startsWith("/cart") && cart?.totalItemQty ? (
                    <p className="text-zinc-400">
                      {cart.totalItemQty} items ready for checkout
                    </p>
                  ) : null}
                </div>

                {/* Cart Activity Loading Spinner */}
                {isCartBusy && (
                  <LoadingSpinner className="py-0! my-0! static!" />
                )}
              </div>

              {cart.totalItemQty && cart.totalItemQty > 0 ? (
                <ClearCartButton className="text-secondary hover:text-secondary-dark transition-colors duration-150 hover:underline" />
              ) : null}
            </div>

            <div className="hidden md:block">
              <StepIndicator />
            </div>
          </div>
        </div>

        {/* Layout */}
        <div className="grid gap-5 grid-cols-1 lg:grid-cols-[1.5fr_1fr] xl:grid-cols-[3fr_1.25fr] xl:gap-8 items-start!">
          {/* Dynamic left-side content */}
          {children}

          {/* Static Order Summary */}
          <OrderSummary
            promoCodeSlot={
              <ApplyCouponToCart appliedCode={cart?.couponCode ?? ""} />
            }
          />
        </div>
      </div>
    </InnerContainer>
  );
};
