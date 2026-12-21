import type { IApiResponse, IQueryMeta } from "@/shared";
import type { TPopulatedProductInCollectionWithReviewStats } from "@/entities/product-collection";
import { catchAsyncServer } from "@/shared/lib/utils";
import { getBaseApiUrl } from "@/shared/api/getBaseApiUrl";

export const getHomeCollectionProducts = catchAsyncServer(
  async (collectionSlug: string) => {
    if (!collectionSlug) throw new Error("Collection slug is required");

    const apiUrl = getBaseApiUrl();
    const res = await fetch(
      `${apiUrl}/products/product-collection/${collectionSlug}`,
      { next: { revalidate: 120 } }
    );

    if (!res.ok)
      throw new Error("Failed to fetch products from the collection");

    return (await res.json()) as IApiResponse<{
      products: TPopulatedProductInCollectionWithReviewStats[];
      queryMeta?: IQueryMeta;
    }>;
  }
);
