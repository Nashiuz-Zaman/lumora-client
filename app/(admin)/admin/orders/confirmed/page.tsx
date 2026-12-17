import { ConfirmedOrdersPage } from "@/_pages/admin-orders";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Confirmed Orders | Admin Panel",
};

const ConfirmedOrdersRoute = () => <ConfirmedOrdersPage />;

export default ConfirmedOrdersRoute;
