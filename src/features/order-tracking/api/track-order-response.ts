import type { IOrder } from "@/entities/order";

export type TTrackOrderData = IOrder & { billingAddress: string };
