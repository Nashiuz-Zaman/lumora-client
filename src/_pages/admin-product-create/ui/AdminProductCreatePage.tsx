"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { useRefState } from "@/shared/lib/hooks/useRefState";
import { useSetElementText } from "@/shared/lib";
import { ProductForm } from "@/features/manage-products";

export const AdminProductCreatePage = () => {
  // set the page heading below
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Create Product");

  return (
    <InnerContainer className="grow">
      <section className="py-10">
        <ProductForm />
      </section>
    </InnerContainer>
  );
};
