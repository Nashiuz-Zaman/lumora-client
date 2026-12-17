import { CustomerOrdersPage } from "@/_pages/customer-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders | Customer Panel",
};

const CustomerOrdersRoute = () => <CustomerOrdersPage />;

export default CustomerOrdersRoute;
