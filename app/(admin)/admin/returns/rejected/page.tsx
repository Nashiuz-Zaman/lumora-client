import { RejectedReturnRequestsPage } from "@/_pages/admin-return-requests";
import { ProtectedRouteProvider } from "@/_app";
import { UserRoles } from "@/entities/user";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rejected Return Requests | Admin Panel",
};

const RejectedRequestsRoute = () => (
  <ProtectedRouteProvider
    allowedRoles={[UserRoles.admin, UserRoles.superAdmin]}
  >
    <RejectedReturnRequestsPage />
  </ProtectedRouteProvider>
);

export default RejectedRequestsRoute;
