import { ReactNode } from "react";
import { AdminProductsLayoutMain } from "@/_app/layouts/admin";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminProductsLayoutMain>{children}</AdminProductsLayoutMain>
);

export default Layout;
