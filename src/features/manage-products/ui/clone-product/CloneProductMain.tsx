"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { ProductForm } from "../shared/ProductForm";
import type { IProduct } from "@/entities/product";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";

export const CloneProductMain = ({ product }: { product?: IProduct }) => {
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
