"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";

interface ISignOutButtonProps {
  onClick: () => void;
  className?: string;
}

export const SignOutButton = ({
  onClick,
  className = "",
}: ISignOutButtonProps) => (
  <ButtonBtn
    noPadding={true}
    type="button"
    onClick={onClick}
    className={`w-full! text-left! [&>span]:!justify-start ${className}`}
  >
    Sign Out
  </ButtonBtn>
);
