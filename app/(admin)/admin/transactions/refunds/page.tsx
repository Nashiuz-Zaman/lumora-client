import { RefundsPage } from "@/_pages/admin-transactions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refunds | Admin Panel",
};

const RefundedPaymentsRoute = () => <RefundsPage />;

export default RefundedPaymentsRoute;
