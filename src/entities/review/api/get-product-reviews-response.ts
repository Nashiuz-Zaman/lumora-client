import type { IQueryMeta } from "@/shared";
import type { IReview, IReviewStats } from "../model/types";

export interface IProductReviewsWithStats {
  stats: IReviewStats;
  reviews: IReview[];
  queryMeta: IQueryMeta;
}
