"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { ProductForm } from "../shared/ProductForm";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";

export const CreateProductMain = () => {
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
