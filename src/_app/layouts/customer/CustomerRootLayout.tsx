import { Suspense } from "react";
import { UserRoles } from "@/entities/user";
import { ProtectedRouteProvider } from "../../providers/ProtectedRouteProvider";
import { CustomerLayoutMain } from "./CustomerLayoutMain";

export const CustomerRootLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { customer } = UserRoles;
  return (
    <Suspense>
      <ProtectedRouteProvider allowedRoles={[customer]}>
        <CustomerLayoutMain>{children}</CustomerLayoutMain>
      </ProtectedRouteProvider>
    </Suspense>
  );
};
