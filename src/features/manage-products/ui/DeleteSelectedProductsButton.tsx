"use client";

import { useModal } from "@/shared/lib/hooks/use-modal";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { TrashcanIcon } from "@/shared/ui/icons/TrashcanIcon";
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
      <ButtonBtnTrans
        onClick={openModal}
        className="text-red-600 font-inherit ml-auto px-4 !h-[50px] shrink-0"
        disabled={productIds.length === 0}
      >
        <TrashcanIcon />
        Delete Selected
      </ButtonBtnTrans>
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
