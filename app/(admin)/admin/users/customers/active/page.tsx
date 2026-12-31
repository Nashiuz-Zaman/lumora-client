import { ActiveCustomersPage } from "@/_pages/admin/customers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Active Customers | Admin Panel",
};

const ActiveCustomersRoute = () => <ActiveCustomersPage />;

export default ActiveCustomersRoute;
