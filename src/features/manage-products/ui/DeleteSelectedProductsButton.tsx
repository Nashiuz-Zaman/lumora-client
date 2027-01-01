"use client";

import { useModal } from "@/shared/lib";
import { catchAsyncGeneral, showToast } from "@/shared/lib";
import { ButtonBtn } from "@/shared/ui";
import { ConfirmationModal } from "@/shared/ui";
import { TrashcanIcon } from "@/shared/ui";
import { useBulkDeleteProductsMutation } from "../api/productApi";

interface IDeleteSelectedProductsButtonProps {
  productIds: string[];
  onDeleted: () => void;
}

export const DeleteSelectedProductsButton = ({
  productIds,
  onDeleted,
}: IDeleteSelectedProductsButtonProps) => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [deleteProducts, { isLoading }] = useBulkDeleteProductsMutation();

  const handleDelete = catchAsyncGeneral(async () => {
    const response = await deleteProducts(productIds).unwrap();

    if (response.success) {
      showToast({ message: response.message });
      closeModal();
      onDeleted();
    }
  });

  return (
    <>
      <ButtonBtn noPadding={true}
        onClick={openModal}
        className="text-red-600 font-inherit ml-auto px-4 h-[50px]! shrink-0"
        disabled={productIds.length === 0}
      >
        <TrashcanIcon />
        Delete Selected
      </ButtonBtn>
      <ConfirmationModal
        isLoading={isLoading}
        show={isModalOpen}
        message={`Are you sure you want to delete ${productIds.length} product(s)?`}
        onConfirm={handleDelete}
        onCancel={closeModal}
      />
    </>
  );
};
