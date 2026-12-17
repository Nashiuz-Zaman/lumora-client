import { DeliveredOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivered Orders | Admin Panel",
};

const DeliveredOrdersRoute = () => <DeliveredOrdersPage />;

export default DeliveredOrdersRoute;
