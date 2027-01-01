import type { IUserBasic, IUser } from "@/entities/user/@x/customer";

// ---------------------------------------------------------
// CUSTOMER ADDRESS
// Represents a customer's address (billing or shipping)
// ---------------------------------------------------------
export interface ICustomerAddress {
  address?: string;
  country?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

// ---------------------------------------------------------
// BASE CUSTOMER USER INFO (shared shape)
// ---------------------------------------------------------
export interface ICustomerUserBase extends IUserBasic {
  image?: IUser["image"];
  createdAt: IUser["createdAt"];
  lastLoginAt?: IUser["lastLoginAt"];
}

// ---------------------------------------------------------
// CUSTOMER MODEL
// Links a user to their billing and shipping addresses
// ---------------------------------------------------------
export interface ICustomer {
  id?: string;
  userId: IUser["_id"];
  billingAddress: ICustomerAddress;
  shippingAddress: ICustomerAddress;
}

// ---------------------------------------------------------
// CUSTOMER PROFILE
// Full customer profile, including optional metadata
// ---------------------------------------------------------
export interface ICustomerProfile extends ICustomerUserBase {
  billingAddress: ICustomer["billingAddress"];
  shippingAddress: ICustomer["shippingAddress"];
}

// Module declaration to add customerDetails to IUserPopulated
declare module "@/entities/user" {
  interface IUserPopulated {
    customerDetails?: ICustomer;
  }
}
