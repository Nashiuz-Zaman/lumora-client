import type { IApiResponse } from "@/shared";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { IProductReviewsWithStats } from "./get-product-reviews-response";
import type { IReview } from "../model/types";
import type { IWriteReviewInput } from "./create-review-request";

export const reviewApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllReviews: builder.query<
      IApiResponse<{ reviews: IReview[] }>,
      Record<string, string | number>
    >({
      query: (params) => ({
        url: `/reviews`,
        method: "GET",
        params,
      }),
    }),

    getProductReviewsAndStats: builder.query<
      IApiResponse<IProductReviewsWithStats>,
      { productId: string; page?: number; limit?: number }
    >({
      query: ({ productId, ...params }) => ({
        url: `/reviews/${productId}`,
        method: "GET",
        params,
      }),
    }),

    // Post a new review for a product
    postReview: builder.mutation<IApiResponse, IWriteReviewInput>({
      query: (data) => ({
        url: `/reviews`,
        method: "POST",
        data,
      }),
    }),

    // Mark a review as helpful
    markReviewHelpful: builder.mutation<IApiResponse, string>({
      query: (reviewId) => ({
        url: `/reviews/${reviewId}/helpful`,
        method: "PATCH",
      }),
    }),

    //  Bulk Approve Reviews
    bulkApproveReviews: builder.mutation<IApiResponse, string[]>({
      query: (ids) => ({
        url: `/reviews/bulk-approve`,
        method: "PATCH",
        data: { ids },
      }),
    }),

    //  Bulk Delete Reviews
    bulkDeleteReviews: builder.mutation<IApiResponse, string[]>({
      query: (ids) => ({
        url: `/reviews/bulk-delete`,
        method: "PATCH",
        data: { ids },
      }),
    }),
  }),
  overrideExisting: false,
});

// ----------
// Exports
// ----------
export const {
  useGetProductReviewsAndStatsQuery,
  usePostReviewMutation,
  useMarkReviewHelpfulMutation,
  useGetAllReviewsQuery,
  useBulkApproveReviewsMutation,
  useBulkDeleteReviewsMutation,
} = reviewApiSlice;
