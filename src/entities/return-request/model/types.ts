import type {
  TReturnReason,
  TReturnRequestStatus,
} from "../config/constants";
import type { IOrder } from "@/entities/order";
import type { IPayment } from "@/entities/payment";
import type { IUserBasic } from "@/entities/user";

// ---------------------------------------------------------
// RETURN REQUEST MODEL
// ---------------------------------------------------------
export interface IReturnRequest<O = string, P = string> extends IUserBasic {
  _id?: string;
  order: O;
  payment: P;
  orderId: string;
  total?: number;
  reason: TReturnReason;
  description: string;
  invoice: string;
  files?: string[];
  status: TReturnRequestStatus;
  createdAt?: string;
  updatedAt?: string;
}

// ---------------------------------------------------------
// POPULATED RETURN REQUEST
// ---------------------------------------------------------
export type TPopulatedReturnRequest = IReturnRequest<IOrder, IPayment>;
