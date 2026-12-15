import { ReactNode } from "react";
import { AdminUsersLayoutMain } from "@/_app/layouts/admin/users/AdminUsersLayoutMain";

const Layout = ({ children }: { children: ReactNode }) => (
  <AdminUsersLayoutMain>{children}</AdminUsersLayoutMain>
);

export default Layout;
