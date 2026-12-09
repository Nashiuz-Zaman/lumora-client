// THIS IS A PAGE

import { InnerContainer } from "@containers/InnerContainer";
import { LinkBtn } from "@buttons/LinkBtn";
import { fetchProductForAdmin } from "@/server-functions/fetchProductForAdmin";
import type { IProduct } from "@/entities/product";
import type { Metadata } from "next";
import { EditProductMain } from "@page-specific/admin/products/edit-product/EditProductMain";

export const metadata: Metadata = {
  title: "Edit Product | Admin Panel",
};

const EditProductPage = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;
  const response = await fetchProductForAdmin(productId);

  if ("isError" in response || !response) {
    return (
      <InnerContainer className="h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="mb-4">
          The product you are looking for could not be found.
        </p>

        <LinkBtn href="/" className="primary-classes">
          Go Home
        </LinkBtn>
      </InnerContainer>
    );
  }

  const product = response.data as IProduct;

  return <EditProductMain product={product} />;
};

export default EditProductPage;
