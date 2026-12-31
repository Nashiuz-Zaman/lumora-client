import { BlockedCustomersPage } from "@/_pages/admin/customers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blocked Customers | Admin Panel",
};

const BlockedCustomersRoute = () => <BlockedCustomersPage />;

export default BlockedCustomersRoute;
