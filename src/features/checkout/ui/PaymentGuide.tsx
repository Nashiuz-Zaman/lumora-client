"use client";

import { useEffect, useRef } from "react";
import { BaseModal } from "@/shared/ui/modals/BaseModal";
import { useModal } from "@/shared/lib/hooks/use-modal";
import { useCartState } from "@/entities/cart";

export const PaymentGuide = () => {
  const { cart, isCartBusy } = useCartState();
  const { isModalOpen, openModal, closeModal } = useModal();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (
      !isModalOpen &&
      !isCartBusy &&
      Array.isArray(cart?.items) &&
      cart.items.length > 0
    ) {
      openModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartBusy, JSON.stringify(cart?.items)]);

  useEffect(() => {
    if (isModalOpen) {
      previouslyFocusedRef.current =
        document.activeElement as HTMLElement | null;
      dialogRef.current?.focus();
    } else if (previouslyFocusedRef.current) {
      previouslyFocusedRef.current.focus();
      previouslyFocusedRef.current = null;
    }
  }, [isModalOpen]);

  return (
    <BaseModal
      condition={isModalOpen}
      closeFunction={closeModal}
      allowCloseOnOutsideClick={false}
      className="bg-white shadow-lg rounded-xl p-6 max-w-md w-full"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dummy-payment-guide-title"
        className="space-y-3 text-sm leading-relaxed text-zinc-700 outline-none"
      >
        <p
          id="dummy-payment-guide-title"
          className="font-semibold text-primary-dark text-lg"
        >
          Dummy Payment Guide
        </p>

        <p>SSLCommerz is currently running in sandbox mode.</p>

        <p>To make a dummy payment, please follow these steps:</p>

        <ol className="list-decimal list-inside space-y-1">
          <li>
            Go to <strong>Mobile Banking</strong>
          </li>
          <li>
            Select <strong>bKash</strong>
          </li>
          <li>
            Choose <strong>Success</strong> or other options to see different
            payment outcomes.
          </li>
        </ol>
      </div>
    </BaseModal>
  );
};
