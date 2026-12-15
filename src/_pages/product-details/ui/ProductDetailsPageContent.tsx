import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { ProductImages } from "./ProductImages";
import { RightSideDetails } from "./RightSideDetails";
import { ProductDetailsTabs } from "./ProductDetailsTabs";
import type { IProductWithFullReviewsStats } from "@/entities/review";
import { Reviews } from "./Reviews";
import { RelatedProducts } from "./related-products/RelatedProducts";
import type { fetchRelatedProductsForCustomer } from "../api/fetchRelatedProductsForCustomer";

interface IProductDetailsPageContentProps {
  productWithReviewsAndStats: IProductWithFullReviewsStats;
  relatedProductsResult: Awaited<
    ReturnType<typeof fetchRelatedProductsForCustomer>
  >;
}

export const ProductDetailsPageContent = ({
  productWithReviewsAndStats,
  relatedProductsResult,
}: IProductDetailsPageContentProps) => {
  const { product } = productWithReviewsAndStats;
  const images =
    product.images?.filter(
      (image): image is string => typeof image === "string",
    ) ?? [];

  return (
    <div className="my-10 3xl:my-14">
      <InnerContainer className="flex flex-col">
        <section className="grid grid-cols-1 2md:grid-cols-[1fr_1.25fr] mb-16 gap-10 lg:gap-6 xl:gap-8 2xl:gap-20">
          {/* left side gallery */}
          <ProductImages data={images} />

          {/* right side text details */}
          <RightSideDetails data={productWithReviewsAndStats} />
        </section>
      </InnerContainer>

      <InnerContainer className="grid grid-cols-1 xl:grid-cols-[5fr_1fr] gap-6">
        <div>
          <ProductDetailsTabs product={product} />
          {product._id && (
            <Reviews
              productId={product._id}
              initialData={productWithReviewsAndStats}
            />
          )}
        </div>
      </InnerContainer>

      {!relatedProductsResult || "isError" in relatedProductsResult ? null : (
        <RelatedProducts
          className="mt-16"
          products={relatedProductsResult}
          navigation={{
            nextEl: ".related-products-next",
            prevEl: ".related-products-prev",
          }}
        />
      )}
    </div>
  );
};
