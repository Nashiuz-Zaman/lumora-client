import { ApprovedReturnRequestsPage } from "@/_pages/admin-return-requests";
import { ProtectedRouteProvider } from "@/_app";
import { UserRoles } from "@/entities/user";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approved Return Requests | Admin Panel",
};

const ApprovedRequestsRoute = () => (
  <ProtectedRouteProvider
    allowedRoles={[UserRoles.admin, UserRoles.superAdmin]}
  >
    <ApprovedReturnRequestsPage />
  </ProtectedRouteProvider>
);

export default ApprovedRequestsRoute;
