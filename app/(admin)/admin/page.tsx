import { AdminWelcomePageMain } from "@/_pages/admin-welcome";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome | Admin Panel",
};

const AdminWelcomePage = () => <AdminWelcomePageMain />;

export default AdminWelcomePage;
