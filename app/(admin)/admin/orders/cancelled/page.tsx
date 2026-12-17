import { CancelledOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders | Admin Panel",
};

const CancelledOrdersRoute = () => <CancelledOrdersPage />;

export default CancelledOrdersRoute;
