import { AdminAllProductsPage } from "@/_pages/admin-all-products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Products | Admin Panel",
};

const AdminDatabaseAllProductsPage = () => <AdminAllProductsPage />;

export default AdminDatabaseAllProductsPage;
