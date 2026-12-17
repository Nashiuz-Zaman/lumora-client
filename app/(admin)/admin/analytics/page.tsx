import { AdminAnalyticsPage } from "@/_pages/admin-analytics";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overview | Admin Panel",
};

const AdminAnalyticsRoute = () => <AdminAnalyticsPage />;

export default AdminAnalyticsRoute;
