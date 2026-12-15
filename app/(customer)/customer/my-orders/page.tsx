import { CustomerOrdersMain } from "@/features/manage-customer-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Orders | Customer Panel",
};

const CustomerOrdersPage = () => <CustomerOrdersMain />;

export default CustomerOrdersPage;
