import type { IOrder } from "../model/types";

export interface ICancelOrdersAdminArgs {
  _ids: NonNullable<IOrder["_id"]>[];
  reason?: IOrder["cancellationReason"];
}
