import { ReactNode } from "react";
import { ReturnsLayoutMain } from "@/_app/layouts/admin";

const Layout = ({ children }: { children: ReactNode }) => (
  <ReturnsLayoutMain>{children}</ReturnsLayoutMain>
);

export default Layout;
