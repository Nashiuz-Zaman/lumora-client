import { ArchivedOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archived Orders | Admin Panel",
};

const ArchivedOrdersRoute = () => <ArchivedOrdersPage />;

export default ArchivedOrdersRoute;
