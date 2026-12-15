import type { IPayment } from "../model/types";

export interface IRefundPaymentArgs {
  _id: string;
  reason: NonNullable<IPayment["refundReason"]>;
}
