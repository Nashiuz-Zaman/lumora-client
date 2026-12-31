"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { ProductForm } from "@/features/manage-products";
import type { IProduct } from "@/entities/product";
import { useRefState } from "@/shared/lib/hooks/useRefState";
import { useSetElementText } from "@/shared/lib";

interface IAdminProductClonePageViewProps {
  product?: IProduct;
}

export const AdminProductClonePageView = ({
  product,
}: IAdminProductClonePageViewProps) => {
  // set the page heading below
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Clone Product");

  return (
    <InnerContainer className="grow">
      <section className="py-10">
        <ProductForm product={product} />
      </section>
    </InnerContainer>
  );
};
