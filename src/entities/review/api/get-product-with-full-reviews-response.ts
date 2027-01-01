import type { IQueryMeta } from "@/shared/api";
import type { IProduct } from "@/entities/product/@x/review";
import type { IReview, IReviewStats } from "../model/types";

export interface IProductWithFullReviewsStats {
  product: IProduct;
  reviews: IReview[];
  reviewStats?: IReviewStats;
  reviewMeta: IQueryMeta;
}
