import { CustomerLayoutMain } from "@/_app/layouts/customer/CustomerLayoutMain";
import { UserRoles } from "@/entities/user";
import {ProtectedRouteProvider} from "@/_app";
import { Suspense } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { customer } = UserRoles;
  return (
    <Suspense>
      <ProtectedRouteProvider allowedRoles={[customer]}>
        <CustomerLayoutMain>{children}</CustomerLayoutMain>
      </ProtectedRouteProvider>
    </Suspense>
  );
};

export default Layout;
