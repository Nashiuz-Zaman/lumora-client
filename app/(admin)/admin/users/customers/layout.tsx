import { ReactNode } from "react";
import { AdminUsersLayoutMain } from "@/_app/layouts/admin";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminUsersLayoutMain>{children}</AdminUsersLayoutMain>
);

export default Layout;
