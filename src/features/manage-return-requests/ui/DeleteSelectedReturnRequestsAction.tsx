"use client";

import type { Ref } from "react";
import { useModal } from "@/shared/lib/hooks/use-modal";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { TrashcanIcon } from "@/shared/ui/icons/TrashcanIcon";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { useDeleteReturnRequestsMutation } from "../api/returnRequestApi";

interface IDeleteSelectedReturnRequestsActionProps {
  actionRef: Ref<HTMLButtonElement>;
  requestIds: string[];
  requestStatus: "approved" | "rejected";
  onSuccess: () => void;
}

export const DeleteSelectedReturnRequestsAction = ({
  actionRef,
  requestIds,
  requestStatus,
  onSuccess,
}: IDeleteSelectedReturnRequestsActionProps) => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [deleteRequests, { isLoading }] = useDeleteReturnRequestsMutation();

  const handleDeleteRequests = catchAsyncGeneral(async () => {
    closeModal();
    const response = await deleteRequests({ ids: requestIds }).unwrap();

    if (response?.success) {
      showToast({ message: response.message });
      onSuccess();
    }
  });

  return (
    <>
      <ButtonBtnTrans
        ref={actionRef}
        onClick={openModal}
        isLoading={isLoading}
        className="text-red-600 font-inherit ml-auto px-4 !h-[50px] shrink-0"
        disabled={requestIds.length < 1}
      >
        <TrashcanIcon />
        Delete Selected
      </ButtonBtnTrans>

      <ConfirmationModal
        show={isModalOpen}
        message={`Delete ${requestIds.length} ${requestStatus} request(s)?`}
        onConfirm={handleDeleteRequests}
        onCancel={closeModal}
        isAnimated
      />
    </>
  );
};
