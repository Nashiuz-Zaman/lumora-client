import { MouseEvent } from "react";
import { HamburgerIcon } from "../icons/HamburgerIcon";

interface MenuBtnProps {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export const MenuBtn = ({ onClick, className = "" }: MenuBtnProps) => {
  return (
    <button
      aria-label="Open Mobile Navigation"
      className={`block ${className}`}
      onClick={onClick}
    >
      <HamburgerIcon className="text-3xl" />
    </button>
  );
};
