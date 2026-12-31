import { RejectedReturnRequestsPage } from "@/_pages/admin-return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rejected Return Requests | Admin Panel",
};

const RejectedRequestsRoute = () => <RejectedReturnRequestsPage />;

export default RejectedRequestsRoute;
