import { AllProductsMain } from "@/features/manage-products";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Products | Admin Panel",
};

const AdminDatabaseAllProductsPage = () => <AllProductsMain />;

export default AdminDatabaseAllProductsPage;
