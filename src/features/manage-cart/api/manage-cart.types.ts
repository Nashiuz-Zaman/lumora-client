export interface IUpdateCartQtyRequest {
  cartItemId: string;
  quantity: number;
}

export interface IRemoveCartItemRequest {
  cartItemId: string;
}
