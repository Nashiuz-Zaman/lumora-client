import type { IQueryMeta } from "@/shared";
import type { IProduct } from "@/entities/product";
import type { IReview, IReviewStats } from "../model/types";

export interface IProductWithFullReviewsStats {
  product: IProduct;
  reviews: IReview[];
  reviewStats?: IReviewStats;
  reviewMeta: IQueryMeta;
}
