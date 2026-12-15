import type { IProduct } from "../model/types";

export type TProductWithMinimalReviewStats = IProduct & {
  averageRating?: number;
  totalReviews?: number;
};
