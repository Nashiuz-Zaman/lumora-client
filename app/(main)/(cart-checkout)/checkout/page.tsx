import type { Metadata } from "next";
import { CheckoutPage } from "@/_pages/checkout";

export const metadata: Metadata = {
  title: "Checkout - Lumora.com",
};

const CheckoutRoute = () => {
  return <CheckoutPage />;
};

export default CheckoutRoute;
