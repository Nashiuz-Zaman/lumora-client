import { ShippedOrdersMain } from "@/features/manage-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipped Orders | Admin Panel",
};

const ShippedOrdersPage = () => <ShippedOrdersMain />;

export default ShippedOrdersPage;
