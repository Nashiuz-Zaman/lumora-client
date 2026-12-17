// THIS IS A PAGE



import { AdminProductCreatePage } from "@/_pages/admin-product-create";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create A Product | Admin Panel",
};

const CreateProductPage = () => <AdminProductCreatePage />;

export default CreateProductPage;
