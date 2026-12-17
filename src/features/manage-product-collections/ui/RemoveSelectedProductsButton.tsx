"use client";

import { useModal } from "@/shared/lib/hooks/use-modal";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { TrashcanIcon } from "@/shared/ui/icons/TrashcanIcon";
import { useRemoveProductsFromProductCollectionMutation } from "../api/productCollectionApi";

interface IRemoveSelectedProductsButtonProps {
  collectionSlug: string;
  productIds: string[];
  onRemoved: () => void;
}

export const RemoveSelectedProductsButton = ({
  collectionSlug,
  productIds,
  onRemoved,
}: IRemoveSelectedProductsButtonProps) => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [removeProducts, { isLoading }] =
    useRemoveProductsFromProductCollectionMutation();

  const handleRemove = catchAsyncGeneral(async () => {
    if (!productIds.length) return;

    const response = await removeProducts({
      slug: collectionSlug,
      productIds,
    }).unwrap();

    if (response.success) {
      showToast({ message: response.message });
      closeModal();
      onRemoved();
    }
  });

  return (
    <>
      <ButtonBtnTrans
        onClick={openModal}
        className="text-red-600 font-inherit text-lg gap-1!"
        disabled={productIds.length === 0}
      >
        <TrashcanIcon className="mr-1" />
        Remove Selected
      </ButtonBtnTrans>
      <ConfirmationModal
        isLoading={isLoading}
        show={isModalOpen}
        message={`Are you sure you want to remove ${productIds.length} product(s) from this collection?`}
        onConfirm={handleRemove}
        onCancel={closeModal}
      />
    </>
  );
};
