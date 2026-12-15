import { ReactNode } from "react";
import { AdminPaymentsLayoutMain } from "@/_app/layouts/admin/payments/AdminPaymentsLayoutMain";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminPaymentsLayoutMain>{children}</AdminPaymentsLayoutMain>
);

export default Layout;
