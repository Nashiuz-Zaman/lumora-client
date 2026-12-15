import { ReactNode } from "react";
import { ReturnsLayoutMain } from "@/_app/layouts/admin/returns/ReturnsLayoutMain";

const Layout = ({ children }: { children: ReactNode }) => (
  <ReturnsLayoutMain>{children}</ReturnsLayoutMain>
);

export default Layout;
