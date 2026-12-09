import type { TPopulatedCart } from "../model/types";


export const emptyCart: TPopulatedCart = {
  _id: "",
  user: null,
  items: [],
  couponCode: "",
  discount: 0,
  tax: 0,
  shippingFee: 0,
  subtotal: 0,
  totalItemQty: 0,
  total: 0,
};
