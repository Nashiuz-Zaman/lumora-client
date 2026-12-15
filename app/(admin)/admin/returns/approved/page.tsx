import { ApprovedRequestsMain } from "@/features/manage-return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approved Return Requests | Admin Panel",
};

const ApprovedRequestsPage = () => <ApprovedRequestsMain />;

export default ApprovedRequestsPage;
