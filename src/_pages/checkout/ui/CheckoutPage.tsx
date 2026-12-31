import { CustomerInfoForm, PaymentGuide } from "@/features/checkout";

export const CheckoutPage = () => {
  return (
    <section aria-label="Checkout" className="w-full">
      <CustomerInfoForm />
      <PaymentGuide />
    </section>
  );
};
