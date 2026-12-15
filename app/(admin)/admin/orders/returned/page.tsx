import { ReturnedOrdersMain } from "@/features/manage-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returned Orders | Admin Panel",
};

const ReturnedOrdersPage = () => <ReturnedOrdersMain />;

export default ReturnedOrdersPage;
