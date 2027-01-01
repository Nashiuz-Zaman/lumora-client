export * from "./model/types";
export * from "./config/constants";
export type { IWriteReviewInput } from "./api/create-review-request";
export type { IProductReviewsWithStats } from "./api/get-product-reviews-response";
export type { IProductWithFullReviewsStats } from "./api/get-product-with-full-reviews-response";
export {
  useGetProductReviewsAndStatsQuery,
  useMarkReviewHelpfulMutation,
  usePostReviewMutation,
} from "./client";
