import type { TQueryDataWithQueryMeta } from "@/shared";
import type { ICustomerUserBase } from "../model/types";
import type { IUser } from "@/entities/user";

export interface IPaginatedCustomer extends ICustomerUserBase {
  _id: string;
  userId: IUser["_id"];
}

export type TPaginatedCustomers = TQueryDataWithQueryMeta<{
  customers: IPaginatedCustomer[];
}>;
