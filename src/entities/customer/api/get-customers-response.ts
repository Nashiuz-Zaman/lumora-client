import type { TQueryDataWithQueryMeta } from "@/shared/api";
import type { ICustomerUserBase } from "../model/types";
import type { IUser } from "@/entities/user/@x/customer";

export interface IPaginatedCustomer extends ICustomerUserBase {
  _id: string;
  userId: IUser["_id"];
}

export type TPaginatedCustomers = TQueryDataWithQueryMeta<{
  customers: IPaginatedCustomer[];
}>;
