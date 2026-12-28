import { CartPage } from "@/_pages/cart";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart | Lumora",
  description: "Review your selected items and proceed to secure checkout.",
  robots: {
    index: false,
    follow: false,
  },
};

const CartRoute = () => <CartPage />;

export default CartRoute;
