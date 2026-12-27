"use client";

import { CustomerInfoForm } from "@/features/checkout/ui/CustomerInfoForm";
import { PaymentGuide } from "@/features/checkout/ui/PaymentGuide";

export const CheckoutPage = () => {
  return (
    <section aria-label="Checkout" className="w-full">
      <CustomerInfoForm />
      <PaymentGuide />
    </section>
  );
};
