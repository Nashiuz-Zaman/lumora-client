import { AdminProductsPage } from "@/_pages/admin-products/index.server";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Central Products Management | Admin Panel",
};

const AdminCentralProductManagementPage = () => <AdminProductsPage />;

export default AdminCentralProductManagementPage;
