"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { ProductForm } from "@/features/manage-products";
import type { IProduct } from "@/entities/product";
import ColorBadge from "@/shared/ui/ColorBadge";
import { ProductStatus } from "@/entities/product";
import { useRefState } from "@/shared/lib/hooks/useRefState";
import { useSetElementText } from "@/shared/lib";

interface IAdminProductEditPageViewProps {
  product: IProduct;
}

export const AdminProductEditPageView = ({
  product,
}: IAdminProductEditPageViewProps) => {
  // Determine badge content and styling
  const isActive = product.status === ProductStatus.Active;
  const badgeText = isActive ? "Published" : "Draft";
  const badgeClass = isActive ? "!bg-green-500" : "!bg-yellow-500";

  // set the page heading below
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Edit Product");

  return (
    <InnerContainer className="grow">
      <section className="py-10">
        <div className="flex items-center justify-between mb-6 2md:max-w-[49%]">
          <ColorBadge className={badgeClass + " ml-2 mr-auto"}>
            {badgeText}
          </ColorBadge>

          <LinkBtn
            className="primary-classes! px-3! py-2!"
            href={`/admin/products/clone?productId=${product._id}`}
          >
            Create Clone
          </LinkBtn>
        </div>

        <ProductForm mode="edit" product={product} />
      </section>
    </InnerContainer>
  );
};
