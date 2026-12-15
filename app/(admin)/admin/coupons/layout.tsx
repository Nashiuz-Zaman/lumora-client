import { ReactNode } from "react";
import { AdminCouponsLayoutMain } from "@/_app/layouts/admin/coupons/AdminCouponsLayoutMain";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminCouponsLayoutMain>{children}</AdminCouponsLayoutMain>
);

export default Layout;
