import { RejectedRequestsMain } from "@/features/manage-return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rejected Return Requests | Admin Panel",
};

const RejectedRequestsPage = () => <RejectedRequestsMain />;

export default RejectedRequestsPage;
