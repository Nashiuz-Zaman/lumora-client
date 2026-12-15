import { PendingRequestsMain } from "@/features/manage-return-requests";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pending Return Requests | Admin Panel",
};

const PendingRequestsPage = () => <PendingRequestsMain />;

export default PendingRequestsPage;
