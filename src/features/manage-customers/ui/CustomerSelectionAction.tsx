"use client";

import type { Ref } from "react";
import { useModal } from "@/shared/lib";
import { catchAsyncGeneral, showToast } from "@/shared/lib";
import { ButtonBtn } from "@/shared/ui";
import { ConfirmationModal } from "@/shared/ui";
import { SuccessIcon } from "@/shared/ui";
import { WarningIcon } from "@/shared/ui";
import {
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
} from "../api/customerApi";

interface ICustomerSelectionActionProps {
  actionRef: Ref<HTMLButtonElement>;
  customerIds: string[];
  status: "active" | "blocked";
  onSuccess: () => void;
}

export const CustomerSelectionAction = ({
  actionRef,
  customerIds,
  status,
  onSuccess,
}: ICustomerSelectionActionProps) => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [blockCustomers, { isLoading: isBlocking }] =
    useBlockCustomersMutation();
  const [unblockCustomers, { isLoading: isUnblocking }] =
    useUnblockCustomersMutation();
  const isActive = status === "active";
  const isLoading = isActive ? isBlocking : isUnblocking;

  const handleUpdateCustomers = catchAsyncGeneral(async () => {
    const response = isActive
      ? await blockCustomers({ _ids: customerIds }).unwrap()
      : await unblockCustomers({ _ids: customerIds }).unwrap();

    if (response?.success) {
      showToast({ message: response.message });
      closeModal();
      onSuccess();
    }
  });

  return (
    <>
      <ButtonBtn noPadding={true}
        ref={actionRef}
        onClick={openModal}
        className={`${
          isActive ? "text-red-600" : "text-green-600"
        } font-inherit ml-auto px-4 !h-[50px] shrink-0`}
        disabled={customerIds.length < 1}
      >
        {isActive ? <WarningIcon /> : <SuccessIcon />}
        {isActive ? "Block Selected" : "Unblock Selected"}
      </ButtonBtn>

      <ConfirmationModal
        show={isModalOpen}
        isLoading={isLoading}
        message={`${isActive ? "Block" : "Unblock"} ${
          customerIds.length
        } customer(s)?`}
        onConfirm={handleUpdateCustomers}
        onCancel={closeModal}
        isAnimated
      />
    </>
  );
};
