import type { IReturnRequest } from "@/entities/returns";
import type { IOrder } from "@/entities/order";
import type { IPayment } from "@/entities/payment";

export type TPopulatedReturnRequest = IReturnRequest<IOrder, IPayment>;
