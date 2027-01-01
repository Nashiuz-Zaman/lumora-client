"use client";

import { useModal } from "@/shared/lib";
import { catchAsyncGeneral, showToast } from "@/shared/lib";
import { ButtonBtn } from "@/shared/ui";
import { ConfirmationModal } from "@/shared/ui";
import { WarningIcon } from "@/shared/ui";
import { useCancelOrdersCustomerMutation } from "../api/customerOrderApi";

interface ICancelCustomerOrderButtonProps {
  orderId: string;
  onCancelled: () => void;
}

export const CancelCustomerOrderButton = ({
  orderId,
  onCancelled,
}: ICancelCustomerOrderButtonProps) => {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [cancelOrders, { isLoading: isCancelling }] =
    useCancelOrdersCustomerMutation();

  const handleCancel = catchAsyncGeneral(async () => {
    const response = await cancelOrders({ _ids: [orderId] }).unwrap();

    if (response.success) {
      showToast({ message: response.message });
      closeModal();
      onCancelled();
    }
  });

  return (
    <>
      <ButtonBtn
        onClick={openModal}
        className="danger-classes rounded-full! px-4! py-2!"
      >
        <WarningIcon /> Cancel
      </ButtonBtn>
      <ConfirmationModal
        isLoading={isCancelling}
        show={isModalOpen}
        message="Do you want to cancel this order?"
        onConfirm={handleCancel}
        onCancel={closeModal}
        isAnimated
      />
    </>
  );
};
