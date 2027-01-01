export interface IAddItemToCartRequest {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface IAddCouponRequest {
  couponCode: string;
}
