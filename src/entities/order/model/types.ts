import { TOrderStatusValue } from "../config/constants";
import type { ICart, TPopulatedCartItem } from "@/entities/cart/@x/order";
import type { ICustomer } from "@/entities/customer/@x/order";
import type { IUserBasic } from "@/entities/user/@x/order";

export interface IOrderActivity {
  time: string;
  status: TOrderStatusValue;
  isArchived: boolean;
}

export interface IOrder extends IUserBasic {
  _id?: string;
  orderId?: string;

  user: string | null;
  cartId: NonNullable<ICart["_id"]>;

  shippingAddress: NonNullable<ICustomer["shippingAddress"]>;
  billingAddress: NonNullable<ICustomer["billingAddress"]>;

  // ---- Totals -----------------------------------------
  subtotal: NonNullable<ICart["subtotal"]>;
  total: NonNullable<ICart["total"]>;
  shippingFee?: ICart["shippingFee"];
  discount?: ICart["discount"];
  tax?: ICart["tax"];

  // ---- Items & coupons --------------------------------
  items: TPopulatedCartItem[];
  couponCode?: ICart["couponCode"];

  // ---- Status & activity -------------------------------
  status: TOrderStatusValue;
  activities: IOrderActivity[];
  isArchived: boolean;

  // ---- Shipping info -----------------------------------
  shippingTrackingNumber?: string;
  shippingCarrier?: string;
  estimatedDelivery?: string;

  // ---- Cancel / Invoice --------------------------------
  cancellationReason?: string;
  invoice?: string;

  createdAt?: string;
  updatedAt?: string;
}

// ---------------------------------------------------------
// ORDER CHECKOUT FORM'S CUSTOMER INFO
// Values used in order checkout
// ---------------------------------------------------------
export interface ICustomerInfoFormValues {
  name: IOrder["name"];
  email: IOrder["email"];
  phone: IOrder["phone"];
  shippingAddress: IOrder["shippingAddress"];
}
