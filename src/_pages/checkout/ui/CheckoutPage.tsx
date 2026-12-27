"use client";

import { usePlaceOrderMutation } from "@/features/checkout/api/checkoutApi";
import { CustomerInfoForm } from "@/features/checkout/ui/CustomerInfoForm";
import { PaymentGuide } from "@/features/checkout/ui/PaymentGuide";

export const CheckoutPage = () => {
  const [placeOrder] = usePlaceOrderMutation();

  return (
    <section aria-label="Checkout" className="w-full">
      <CustomerInfoForm placeOrder={placeOrder} />
      <PaymentGuide />
    </section>
  );
};
