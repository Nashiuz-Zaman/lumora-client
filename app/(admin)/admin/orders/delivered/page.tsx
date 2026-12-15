import { DeliveredOrdersMain } from "@/features/manage-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivered Orders | Admin Panel",
};

const DeliveredOrdersPage = () => <DeliveredOrdersMain />;

export default DeliveredOrdersPage;
