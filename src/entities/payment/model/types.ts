import { TPaymentType } from "../config/constants";
import type { IOrder } from "@/entities/order/@x/payment";
import type { IUserBasic } from "@/entities/user/@x/payment";

// ---------------------------------------------------------
// PAYMENT MODEL
// Represents a payment record for an order
// ---------------------------------------------------------
export interface IPayment extends IUserBasic {
  _id?: string;
  order: NonNullable<IOrder["_id"]>;
  orderId: NonNullable<IOrder["orderId"]>;

  type: TPaymentType;
  transactionId?: string;

  amount: number;
  details?: Record<string, any>;
  cardType?: string;
  refundReason?: string;

  createdAt?: string;
  updatedAt?: string;
}
