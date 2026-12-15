import type { IOrder } from "../model/types";

export interface ICancelOrdersCustomerArgs {
  _ids: NonNullable<IOrder["_id"]>[];
}
