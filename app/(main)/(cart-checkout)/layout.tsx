import { ReactNode } from "react";
import { CartCheckoutLayout } from "@/_pages/cart";

const Layout = ({ children }: { children: ReactNode }) => {
  return <CartCheckoutLayout>{children}</CartCheckoutLayout>;
};

export default Layout;
