import { ShippedOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipped Orders | Admin Panel",
};

const ShippedOrdersRoute = () => <ShippedOrdersPage />;

export default ShippedOrdersRoute;
