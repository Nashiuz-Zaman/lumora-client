import { TReviewStatus } from "../config/constants";
import { IUser } from "@/entities/user";
import { IProduct } from "@/entities/product";

// ---------------------------------------------------------
// REVIEW MODEL
// ---------------------------------------------------------
export interface IReview {
  _id?: string;
  user: string | Partial<IUser>;
  name: string;
  product: string | Partial<IProduct>;
  title: string;
  rating: number;
  comment?: string;
  status: TReviewStatus;
  helpfulBy?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// ---------------------------------------------------------
// REVIEW STATS
// ---------------------------------------------------------
export interface IReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingCounts: Record<number, number>;
  ratingPercentages: Record<number, number>;
}
