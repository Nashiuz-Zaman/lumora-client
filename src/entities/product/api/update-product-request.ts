import type { IProduct } from "../model/types";

export interface IUpdateProductArgs {
  id: string;
  data: Partial<IProduct>;
}
