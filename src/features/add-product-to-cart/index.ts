"use client";

export { AddProductToCart } from "./ui/AddProductToCart";
export { ProductQuickViewModal } from "./ui/ProductQuickViewModal";
export type { IAddItemToCartRequest } from "./api/add-product-to-cart.types";
export {
  setIsModalOpen,
  setQuickViewModalData,
} from "./model/productQuickViewSlice";
export { default as productQuickViewReducer } from "./model/productQuickViewSlice";
