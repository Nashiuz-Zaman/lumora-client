"use client";

import type { TProductWithMinimalReviewStats } from "@/entities/product";
import { ButtonBtn } from "@/shared/ui";
import { CartIcon } from "@/shared/ui";
import { useDispatch } from "react-redux";
import {
  setIsModalOpen,
  setQuickViewModalData,
} from "../model/productQuickViewSlice";
import { useBackdrop } from "@/shared/lib";

interface IProductQuickViewButtonProps {
  product: TProductWithMinimalReviewStats;
}

export const ProductQuickViewButton = ({
  product,
}: IProductQuickViewButtonProps) => {
  const dispatch = useDispatch();
  const { openBackdrop } = useBackdrop();

  const handleClick = () => {
    dispatch(setQuickViewModalData(product));
    openBackdrop();
    dispatch(setIsModalOpen(true));
  };

  return (
    <ButtonBtn
      onClick={handleClick}
      title="Add Item To Cart"
      className="primary-outlined-classes! rounded-full! py-2! mx-auto gap-2! font-medium!"
    >
      <CartIcon className="text-2xl" /> Add to Cart
    </ButtonBtn>
  );
};
