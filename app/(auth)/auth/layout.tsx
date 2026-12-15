import { AuthLayoutMain } from "@/_app/layouts/auth/AuthLayoutMain";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <AuthLayoutMain>{children}</AuthLayoutMain>
);

export default Layout;
