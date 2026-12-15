import { CustomerWelcomePageMain } from "@/_pages/customer-welcome";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome | Customer Panel",
};

const CustomerWelcomePage = () => <CustomerWelcomePageMain />;

export default CustomerWelcomePage;
