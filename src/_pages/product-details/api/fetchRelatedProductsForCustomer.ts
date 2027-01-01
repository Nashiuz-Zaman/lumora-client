import type { IApiResponse } from "@/shared/api";
import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { catchAsyncServer } from "@/shared/lib";
import { getBaseApiUrl } from "@/shared/api";

export const fetchRelatedProductsForCustomer = catchAsyncServer(
  async (productId: string, topCategoryId: string) => {
    if (!productId || !topCategoryId)
      throw new Error("productId and topCategoryId are required");

    const apiUrl = getBaseApiUrl();

    const params = new URLSearchParams({ productId, topCategoryId });
    const url = `${apiUrl}/products/related-products?${params}`;

    const res = await fetch(url, {
      next: { revalidate: 0 },
    });

    if (!res.ok) throw new Error("Failed to fetch related products");

    const result: IApiResponse<{ products: TProductWithMinimalReviewStats[] }> =
      await res.json();

    return result?.data?.products;
  }
);
