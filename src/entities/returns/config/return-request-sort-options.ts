import type { TSortOptions } from "@/shared/lib";
import type { IReturnRequest } from "../model/return-request";

// Return request sort options (frozen)
export const ReturnRequestSortOptions = Object.freeze([
  { label: "Customer", value: "name" },
  { label: "Email", value: "email" },
  { label: "Order ID", value: "orderId" },
  { label: "Order Total", value: "total" },
  { label: "Reason", value: "reason" },
] as const satisfies TSortOptions<IReturnRequest>);
