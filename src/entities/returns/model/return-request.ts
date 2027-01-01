import type { TReturnReason } from "./return-reason";

// ---------------------------------------------------------
// RETURN REQUEST MODEL
// ---------------------------------------------------------
export const ReturnRequestStatus = Object.freeze({
  Rejected: -1,
  Pending: 0,
  Approved: 1,
} as const);

export type TReturnRequestStatus =
  (typeof ReturnRequestStatus)[keyof typeof ReturnRequestStatus];

export interface IReturnRequest<O = string, P = string> {
  _id?: string;
  order: O;
  payment: P;
  orderId: string;
  total?: number;
  name: string;
  email: string;
  phone?: string;
  reason: TReturnReason;
  description: string;
  invoice: string;
  files?: string[];
  status: TReturnRequestStatus;
  createdAt?: string;
  updatedAt?: string;
}
