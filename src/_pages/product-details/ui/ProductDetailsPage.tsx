import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { fetchProductForCustomer } from "../api/fetchProductForCustomer";
import { fetchRelatedProductsForCustomer } from "../api/fetchRelatedProductsForCustomer";
import { ProductDetailsPageContent } from "./ProductDetailsPageContent";

interface IProductDetailsPageProps {
  slug: string;
}

export const ProductDetailsPage = async ({
  slug,
}: IProductDetailsPageProps) => {
  const productResult = await fetchProductForCustomer(slug, {
    reviewStats: true,
  });

  if (!productResult || "isError" in productResult) {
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

  const { product } = productResult;
  const relatedProductsResult =
    product._id && product.topCategory
      ? await fetchRelatedProductsForCustomer(product._id, product.topCategory)
      : undefined;

  return (
    <ProductDetailsPageContent
      productWithReviewsAndStats={productResult}
      relatedProductsResult={relatedProductsResult}
    />
  );
};
