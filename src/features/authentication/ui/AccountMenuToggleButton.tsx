"use client";

import type { ReactNode } from "react";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";

interface IAccountMenuToggleButtonProps {
  children: ReactNode;
  onClick: () => void;
  ariaLabel: string;
  className?: string;
}

export const AccountMenuToggleButton = ({
  children,
  onClick,
  ariaLabel,
  className = "",
}: IAccountMenuToggleButtonProps) => (
  <ButtonBtn
    noPadding={true}
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className={className}
  >
    {children}
  </ButtonBtn>
);
