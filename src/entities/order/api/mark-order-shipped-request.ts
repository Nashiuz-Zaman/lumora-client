import type { IOrder } from "../model/types";

export type IMarkOrderShippedArgs = {
  shippingTrackingNumber: NonNullable<IOrder["shippingTrackingNumber"]>;
  shippingCarrier: NonNullable<IOrder["shippingCarrier"]>;
  estimatedDelivery: NonNullable<IOrder["estimatedDelivery"]>;
  _id: NonNullable<IOrder["_id"]>;
};
