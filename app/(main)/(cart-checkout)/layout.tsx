import { ReactNode } from "react";
import { CartCheckoutLayout } from "@/widgets/cart-checkout-layout";

const Layout = ({ children }: { children: ReactNode }) => {
  return <CartCheckoutLayout>{children}</CartCheckoutLayout>;
};

export default Layout;
