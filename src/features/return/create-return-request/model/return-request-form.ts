import type { TReturnReason } from "@/entities/returns";

export interface IReturnRequestFormValues {
  orderId: string;
  reason: TReturnReason;
  description: string;
  invoiceFile: FileList;
  proofFiles?: FileList;
}
