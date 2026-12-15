import { ActiveCustomersMain } from "@/features/manage-customers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Active Customers | Admin Panel",
};

const ActiveCustomersPage = () => <ActiveCustomersMain />;

export default ActiveCustomersPage;
