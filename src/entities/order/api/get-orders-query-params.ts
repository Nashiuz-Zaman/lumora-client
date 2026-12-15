import type { TOrderStatusValue } from "../config/constants";

export type TStatusValue = TOrderStatusValue | "all";

export interface IOrderQueriesParams {
  page: number;
  sort: string;
  search: string;
  status?: TStatusValue;
  isArchived: boolean;
  user?: string;
}
