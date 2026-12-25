import { CouponStatus } from "@/entities/coupon";
import { OrderStatus } from "@/entities/order";
import { ProductStatus } from "@/entities/product";
import { ReturnRequestStatus } from "@/entities/return-request";
import { ReviewStatus } from "@/entities/review";

// --- Coupon Status ---
export const getCouponStatusLabel = (statusCode: number): string => {
  const entry = Object.entries(CouponStatus).find(
    ([, value]) => value === statusCode,
  );
  return entry ? entry[0] : "Unknown";
};

export const getCouponStatusTextColor = (code: number): string => {
  switch (code) {
    case CouponStatus.Expired:
      return "text-yellow-500";
    case CouponStatus.Active:
      return "text-green-600";
    default:
      return "text-zinc-700";
  }
};

// --- Order Status ---
export const getOrderStatusLabel = (status: number): string => {
  const label =
    Object.entries(OrderStatus).find(([, value]) => value === status)?.[0] ??
    "Unknown";

  if (label === "Deleted") return "Archived";
  else return label;
};

export const getOrderStatusTextColor = (code: number): string => {
  switch (code) {
    case OrderStatus.Pending:
      return "text-amber-600";
    case OrderStatus.Confirmed:
      return "text-green-600";
    case OrderStatus.Shipped:
      return "text-indigo-600";
    case OrderStatus.Delivered:
      return "text-green-600";
    case OrderStatus.Cancelled:
      return "text-red-600";
    case OrderStatus.Returned:
      return "text-zinc-500";
    default:
      return "text-zinc-700";
  }
};

// --- Product Status ---
export const getProductStatusTextColor = (code: number): string => {
  switch (code) {
    case ProductStatus.Active:
      return "text-green-600";
    case ProductStatus.Draft:
      return "text-yellow-600";
    case ProductStatus.Deleted:
      return "text-red-500";
    default:
      return "text-zinc-600";
  }
};

// --- Review Status ---
export const getReviewStatusLabel = (status: number): string => {
  switch (status) {
    case ReviewStatus.Deleted:
      return "Deleted";
    case ReviewStatus.Pending:
      return "Pending Approval";
    case ReviewStatus.Approved:
      return "Approved";
    default:
      return "Unknown";
  }
};

export const getReviewStatusTextColor = (status: number): string => {
  switch (status) {
    case ReviewStatus.Deleted:
      return "text-red-600";
    case ReviewStatus.Pending:
      return "text-yellow-500";
    case ReviewStatus.Approved:
      return "text-green-600";
    default:
      return "text-zinc-700";
  }
};

// --- Return Request Status ---
export const getReturnRequestStatusLabel = (status: number): string => {
  switch (status) {
    case ReturnRequestStatus.Rejected:
      return "Rejected";
    case ReturnRequestStatus.Pending:
      return "Pending";
    case ReturnRequestStatus.Approved:
      return "Approved";
    default:
      return "Unknown";
  }
};

export const getReturnRequestStatusTextColor = (status: number): string => {
  switch (status) {
    case ReturnRequestStatus.Rejected:
      return "text-red-600";
    case ReturnRequestStatus.Pending:
      return "text-yellow-500";
    case ReturnRequestStatus.Approved:
      return "text-green-600";
    default:
      return "text-zinc-700";
  }
};
