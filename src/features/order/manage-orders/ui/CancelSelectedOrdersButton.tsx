"use client";

import { ButtonBtn } from "@/shared/ui";
import { WarningIcon } from "@/shared/ui";
import type { Ref } from "react";

interface ICancelSelectedOrdersButtonProps {
  disabled: boolean;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}

export const CancelSelectedOrdersButton = ({
  disabled,
  onClick,
  buttonRef,
}: ICancelSelectedOrdersButtonProps) => (
  <ButtonBtn
    noPadding={true}
    ref={buttonRef}
    onClick={onClick}
    disabled={disabled}
    className="text-red-600 font-inherit ml-auto px-4 h-[50px]! shrink-0"
  >
    <WarningIcon />
    Cancel Selected
  </ButtonBtn>
);
