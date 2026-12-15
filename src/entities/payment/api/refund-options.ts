import type { IPayment } from "../model/types";

export interface IRefundOptions {
  refundAmount: number;
  refundReason: IPayment["refundReason"];
  bankTranId: string;
  refundTransId: string;
  refeId: string;
}
