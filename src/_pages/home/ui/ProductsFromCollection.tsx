import { CenterContainer } from "@/shared/ui/containers/CenterContainer";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import type { TCustomSwiperProps } from "@/shared/ui/CustomSwiper";
import { ProductQuickViewSwiper } from "@/features/product-quick-view";
import { fetchCollectionProducts } from "../api/fetchCollectionProducts";
import type { TProductWithMinimalReviewStats } from "@/entities/product";
import type { TPopulatedProductInCollectionWithReviewStats } from "@/entities/product-collection";
import { ProductsFromCollectionHeader } from "./ProductsFromCollectionHeader";
import { fetchCategoryTree } from "@/entities/category/index.server";

interface IProductsFromCollectionProps {
  id?: string;
  collectionSlug: string;
  title: string;
  tagline?: string;
  className?: string;
  parentCategorySlug?: string;
  navigation: TCustomSwiperProps<TProductWithMinimalReviewStats>["navigation"];
}

export const ProductsFromCollection = async ({
  collectionSlug,
  title,
  tagline,
  className = "",
  parentCategorySlug,
  navigation,
  id,
}: IProductsFromCollectionProps) => {
  if (!collectionSlug) return null;

  // These two requests start in parallel!
  const [productResult, categoryResult] = await Promise.all([
    fetchCollectionProducts(collectionSlug),
    parentCategorySlug ? fetchCategoryTree() : Promise.resolve(undefined),
  ]);

  if (!productResult || "isError" in productResult) {
    return (
      <InnerContainer className="h-48 flex items-center justify-center">
        <p className="text-sm text-gray-500">Products currently unavailable</p>
      </InnerContainer>
    );
  }

  const products = productResult.data?.products || [];
  const categoryTree =
    parentCategorySlug &&
    categoryResult !== undefined &&
    !("isError" in categoryResult)
      ? categoryResult.categoryTree
      : [];

  const mergedProducts: TProductWithMinimalReviewStats[] =
    products.map((p: TPopulatedProductInCollectionWithReviewStats) => ({
      ...p.product,
      ...p.reviewStats,
    }));

  return (
    <CenterContainer id={id}>
      <section className={`w-full ${className}`}>
        <ProductsFromCollectionHeader
          title={title}
          tagline={tagline}
          navigation={navigation}
          parentCategorySlug={parentCategorySlug}
          categoryTree={categoryTree} // Now populated locally
        />
        
        <ProductQuickViewSwiper
          navigation={navigation}
          products={mergedProducts}
        />
      </section>
    </CenterContainer>
  );
};
