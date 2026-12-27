import { OrderStatus } from "@/entities/order";
import type { ICart, TPopulatedCartItem } from "@/entities/cart";
import type { ICustomerInfoFormValues, IOrder } from "@/entities/order";
import type { usePlaceOrderMutation } from "../api/checkoutApi";

export const createOrderFromCart = (
  cart: ICart<TPopulatedCartItem>,
  customerInfo: ICustomerInfoFormValues
): IOrder => ({
  cartId: cart._id as string,
  user: cart.user,
  // backend will check if there is a customer by this email if there is user will be set to that person
  name: customerInfo.name,
  email: customerInfo.email,
  phone: customerInfo.phone,
  shippingAddress: customerInfo.shippingAddress,
  billingAddress: customerInfo.shippingAddress,
  subtotal: cart.subtotal ?? 0,
  total: cart.total ?? 0,
  shippingFee: cart.shippingFee ?? 0,
  discount: cart.discount ?? 0,
  tax: cart.tax ?? 0,
  items: cart.items,
  couponCode: cart.couponCode ?? "",
  status: OrderStatus.Pending,
  isArchived: false,
  activities: [
    {
      time: new Date().toISOString(),
      status: OrderStatus.Pending,
      isArchived: false,
    },
  ],
});

export type TPlaceOrderTrigger = ReturnType<typeof usePlaceOrderMutation>[0];
