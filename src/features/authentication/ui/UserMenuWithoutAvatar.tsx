"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AccountMenuToggleButton } from "./AccountMenuToggleButton";
import { SignOutButton } from "./SignOutButton";
import { ThreeDotIcon } from "@/shared/ui/icons/ThreeDotIcon";
import { useClickOutside } from "@/shared/lib";

type TUserMenuWithoutAvatarProps = {
  logoutFunction?: () => void;
  className?: string;
};

export const UserMenuWithoutAvatar = ({
  logoutFunction,
  className = "",
}: TUserMenuWithoutAvatarProps) => {
  const [isClient, setIsClient] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => setIsClient(true), []);
  useClickOutside(showMenu, (e) => {
    const target = e.target as HTMLElement | null;
    if (!target?.closest(".menu")) {
      setShowMenu(false);
    }
  });

  if (!isClient) return null;

  const optionClasses =
    "flex font-semibold text-zinc-500 items-center gap-2 hover:text-primary transition-all duration-200 cursor-pointer";

  return (
    <div className={`relative ${className}`}>
      {/* Three-dot button */}
      <AccountMenuToggleButton
        onClick={() => setShowMenu((prev) => !prev)}
        ariaLabel="Toggle account menu"
        className="p-2 rounded-full hover:bg-zinc-100 cursor-pointer"
      >
        <ThreeDotIcon className="text-2xl three-dot-icon" />
      </AccountMenuToggleButton>

      {/* Dropdown menu */}
      {showMenu && (
        <div className="menu rounded-lg w-72.5 bg-white border border-zinc-100 shadow-md p-4 px-6 absolute z-30 top-full right-0 mt-2 space-y-5 text-left cursor-default">
          <Link
            onClick={() => setShowMenu(false)}
            href="/"
            className={optionClasses}
          >
            <span>Home</span>
          </Link>

          <Link
            onClick={() => setShowMenu(false)}
            href={"/admin"}
            className={optionClasses}
          >
            <span>Dashboard</span>
          </Link>

          <SignOutButton
            onClick={() => {
              logoutFunction?.();
              setShowMenu(false);
            }}
            className={optionClasses}
          />
        </div>
      )}
    </div>
  );
};
