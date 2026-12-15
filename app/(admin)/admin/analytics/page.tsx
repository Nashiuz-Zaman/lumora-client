import { AnalyticsOverviewMain } from "@/features/view-admin-analytics";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overview | Admin Panel",
};

const AdminAnalyticsPage = () => <AnalyticsOverviewMain />;

export default AdminAnalyticsPage;
