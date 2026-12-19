"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { useLogout } from "@/features/logout/model/useLogout";

interface ILogoutBtnProps {
  className?: string;
  onClick?: () => void;
}

export const LogoutBtn = ({ className = "", onClick }: ILogoutBtnProps) => {
  const { logout, isLogoutLoading } = useLogout();

  return (
    <ButtonBtn
      noPadding={true}
      type="button"
      onClick={() => {
        logout();
        onClick?.();
      }}
      disabled={isLogoutLoading}
      className={`w-full! text-left! [&>span]:justify-start! ${className}`}
    >
      Sign Out
    </ButtonBtn>
  );
};
