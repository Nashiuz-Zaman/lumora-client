import { PaymentsPage } from "@/_pages/admin-transactions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payments | Admin Panel",
};

const PaidPaymentsRoute = () => <PaymentsPage />;

export default PaidPaymentsRoute;
