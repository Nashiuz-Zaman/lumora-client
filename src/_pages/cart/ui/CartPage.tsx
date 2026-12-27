import { Metadata } from "next";
import { CartItemList } from "@/features/cart/manage-items";

export const metadata: Metadata = {
  title: "Shopping Cart | Lumora",
  description: "Review your selected items and proceed to secure checkout.",
  robots: {
    index: false,
    follow: false,
  },
};

export const CartPage = () => {
  return (
    <main aria-label="Shopping Cart">
      <CartItemList />
    </main>
  );
};
