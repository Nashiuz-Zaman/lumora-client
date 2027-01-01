import { Suspense } from "react";
import { UserRoles } from "@/entities/user";
import { ProtectedRouteProvider } from "../../providers/ProtectedRouteProvider";
import { AdminLayoutMain } from "./AdminLayoutMain";

export const AdminRootLayout = ({ children }: { children: React.ReactNode }) => {
  const { admin, superAdmin } = UserRoles;
  return (
    <Suspense>
      <ProtectedRouteProvider allowedRoles={[admin, superAdmin]}>
        <AdminLayoutMain>{children}</AdminLayoutMain>
      </ProtectedRouteProvider>
    </Suspense>
  );
};
