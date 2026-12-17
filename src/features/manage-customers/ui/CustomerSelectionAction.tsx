"use client";

import type { Ref } from "react";
import { useModal } from "@/shared/lib/hooks/use-modal";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { SuccessIcon } from "@/shared/ui/icons/SuccessIcon";
import { WarningIcon } from "@/shared/ui/icons/WarningIcon";
import {
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
} from "@/features/manage-customer-account";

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
      <ButtonBtnTrans
        ref={actionRef}
        onClick={openModal}
        className={`${
          isActive ? "text-red-600" : "text-green-600"
        } font-inherit ml-auto px-4 !h-[50px] shrink-0`}
        disabled={customerIds.length < 1}
      >
        {isActive ? <WarningIcon /> : <SuccessIcon />}
        {isActive ? "Block Selected" : "Unblock Selected"}
      </ButtonBtnTrans>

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
