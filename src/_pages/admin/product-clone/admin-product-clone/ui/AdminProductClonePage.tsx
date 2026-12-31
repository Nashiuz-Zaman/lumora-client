import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { fetchProductForAdmin } from "@/features/manage-products/index.server";
import type { IProduct } from "@/entities/product";
import { stripIdsAndResetSku } from "../lib/strip-ids-and-reset-sku";
import { AdminProductClonePageView } from "./AdminProductClonePageView";

export interface IAdminProductClonePageProps {
  searchParams: Promise<{ productId?: string }>;
}

export const AdminProductClonePage = async ({
  searchParams,
}: IAdminProductClonePageProps) => {
  const { productId } = await searchParams;
  const response = await fetchProductForAdmin(productId!);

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

  let product: IProduct | undefined;
  if (response.success) {
    product = stripIdsAndResetSku(response.data as IProduct);
  }

  return <AdminProductClonePageView product={product} />;
};
