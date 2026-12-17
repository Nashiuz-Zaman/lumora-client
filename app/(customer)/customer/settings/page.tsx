import { CustomerSettingsPage } from "@/_pages/customer-settings";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Settings | Customer Panel",
};

const CustomerSettingsRoute = () => <CustomerSettingsPage />;

export default CustomerSettingsRoute;
