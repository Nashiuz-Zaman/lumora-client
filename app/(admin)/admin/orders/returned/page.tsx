import { ReturnedOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returned Orders | Admin Panel",
};

const ReturnedOrdersRoute = () => <ReturnedOrdersPage />;

export default ReturnedOrdersRoute;
