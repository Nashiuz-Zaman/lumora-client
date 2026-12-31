import { OrderStatus } from "../config/constants";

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
