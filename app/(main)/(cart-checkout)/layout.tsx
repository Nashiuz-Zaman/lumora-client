import { ReactNode } from "react";
import { CartCheckoutLayout } from "@/_app/layouts/cart-checkout";

const Layout = ({ children }: { children: ReactNode }) => {
  return <CartCheckoutLayout>{children}</CartCheckoutLayout>;
};

export default Layout;
