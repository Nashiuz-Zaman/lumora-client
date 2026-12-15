import type { IApiResponse } from "@/shared";
import type { IProduct } from "@/entities/product";
import type { IProductWithFullReviewsStats } from "@/entities/review";
import { catchAsyncServer } from "@/shared/lib/utils";
import { getBaseApiUrl } from "@/shared/api/getBaseApiUrl";

interface IGetProductOptions {
  limitFields?: (keyof IProduct)[];
  populate?: string;
  reviewStats?: boolean;
}

export const fetchProductForCustomer = catchAsyncServer(
  async (slug: string, options?: IGetProductOptions) => {
    if (!slug) throw new Error("Slug is required");

    const apiUrl = getBaseApiUrl();
    const params = new URLSearchParams();

    if (options?.limitFields)
      params.append("limitFields", options.limitFields.join(","));
    if (options?.populate) params.append("populate", options.populate);
    if (options?.reviewStats) params.append("reviewStats", "true");

    const url = `${apiUrl}/products/${slug}/customer${
      params.toString() ? `?${params.toString()}` : ""
    }`;

    const res = await fetch(url, {
      next: { revalidate: 18000 },
    });

    if (!res.ok) throw new Error("Failed to fetch product data");

    const result: IApiResponse<IProductWithFullReviewsStats> = await res.json();

    return result?.data;
  }
);
