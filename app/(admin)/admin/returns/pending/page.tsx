import { PendingReturnRequestsPage } from "@/_pages/admin-return-requests";
import { ProtectedRouteProvider } from "@/_app";
import { UserRoles } from "@/entities/user";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pending Return Requests | Admin Panel",
};

const PendingRequestsRoute = () => (
  <ProtectedRouteProvider
    allowedRoles={[UserRoles.admin, UserRoles.superAdmin]}
  >
    <PendingReturnRequestsPage />
  </ProtectedRouteProvider>
);

export default PendingRequestsRoute;
