import type { Metadata } from "next";
import { CheckoutPage } from "@/_pages/checkout";

export const metadata: Metadata = {
  title: "Secure Checkout | Lumora",
  description: "Complete your purchase at Lumora. Secure payment, fast delivery, and premium service await you.",
  robots: {
    index: false,
    follow: false,
  },
};

const CheckoutRoute = () => {
  return <CheckoutPage />;
};

export default CheckoutRoute;
