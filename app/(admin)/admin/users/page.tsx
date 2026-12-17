import { AdminUsersPage } from "@/_pages/admin-users";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Central Users Management | Admin Panel",
};

const AdminCentralUserManagementPage = () => <AdminUsersPage />;

export default AdminCentralUserManagementPage;
