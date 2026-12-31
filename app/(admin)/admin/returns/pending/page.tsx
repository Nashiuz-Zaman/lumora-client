import { PendingReturnRequestsPage } from "@/_pages/admin/return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pending Return Requests | Admin Panel",
};

const PendingRequestsRoute = () => <PendingReturnRequestsPage />;

export default PendingRequestsRoute;
