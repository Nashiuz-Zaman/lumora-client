import { ApprovedReturnRequestsPage } from "@/_pages/admin/return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approved Return Requests | Admin Panel",
};

const ApprovedRequestsRoute = () => <ApprovedReturnRequestsPage />;

export default ApprovedRequestsRoute;
