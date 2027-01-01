import { baseApiSlice } from "@/shared/api";
import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared/api";
import type { IMultipleResourceQueryParams } from "@/shared/lib";
import type { TProductWithMinimalReviewStats } from "./product-with-review-stats-response";

const searchProductsApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    searchProducts: builder.query<
      IApiResponse<
        TQueryDataWithQueryMeta<{
          products: TProductWithMinimalReviewStats[];
          brands: string[];
        }>
      >,
      IMultipleResourceQueryParams
    >({
      query: (params) => ({
        url: "/products/search",
        method: "GET",
        params,
      }),
      keepUnusedDataFor: 60,
    }),
  }),
  overrideExisting: "throw",
});

export const { useSearchProductsQuery } = searchProductsApi;
