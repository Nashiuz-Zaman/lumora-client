import { ReactNode } from "react";
import { AdminOrdersLayoutMain } from "@/_app/layouts/admin";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminOrdersLayoutMain>{children}</AdminOrdersLayoutMain>
);

export default Layout;
