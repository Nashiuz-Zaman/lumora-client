import { BlockedCustomersPage } from "@/_pages/admin-customers";
import { ProtectedRouteProvider } from "@/_app";
import { UserRoles } from "@/entities/user";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blocked Customers | Admin Panel",
};

const BlockedCustomersRoute = () => (
  <ProtectedRouteProvider
    allowedRoles={[UserRoles.admin, UserRoles.superAdmin]}
  >
    <BlockedCustomersPage />
  </ProtectedRouteProvider>
);

export default BlockedCustomersRoute;
