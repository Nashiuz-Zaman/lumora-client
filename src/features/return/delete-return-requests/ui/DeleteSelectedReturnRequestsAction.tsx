"use client";

import type { Ref } from "react";
import { useModal } from "@/shared/lib/hooks/useModal";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { TrashcanIcon } from "@/shared/ui/icons/TrashcanIcon";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { useDeleteReturnRequestsMutation } from "../api/deleteReturnRequestsApi";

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
      <ButtonBtn noPadding={true}
        ref={actionRef}
        onClick={openModal}
        isLoading={isLoading}
        className="text-red-600 font-inherit ml-auto px-4 h-[50px]! shrink-0"
        disabled={requestIds.length < 1}
      >
        <TrashcanIcon />
        Delete Selected
      </ButtonBtn>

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
