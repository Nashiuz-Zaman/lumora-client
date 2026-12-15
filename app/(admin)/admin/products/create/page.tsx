// THIS IS A PAGE



import { CreateProductMain } from "@/features/manage-products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create A Product | Admin Panel",
};

const CreateProductPage = async () => {
  return <CreateProductMain />;
};

export default CreateProductPage;
