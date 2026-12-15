import { ReactNode } from "react";
import { AdminOrdersLayoutMain } from "@/_app/layouts/admin/orders/AdminOrdersLayoutMain";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminOrdersLayoutMain>{children}</AdminOrdersLayoutMain>
);

export default Layout;
