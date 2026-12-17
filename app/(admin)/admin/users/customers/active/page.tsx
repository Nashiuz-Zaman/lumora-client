import { ActiveCustomersPage } from "@/_pages/admin-customers";
import { ProtectedRouteProvider } from "@/_app";
import { UserRoles } from "@/entities/user";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Active Customers | Admin Panel",
};

const ActiveCustomersRoute = () => (
  <ProtectedRouteProvider
    allowedRoles={[UserRoles.admin, UserRoles.superAdmin]}
  >
    <ActiveCustomersPage />
  </ProtectedRouteProvider>
);

export default ActiveCustomersRoute;
