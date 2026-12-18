"use client";

import Link from "next/link";
import { MouseEvent, AnchorHTMLAttributes } from "react";

interface ILinkBtnProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  isExternal?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  noPadding?: boolean;
}

export const LinkBtn = ({
  children,
  href = "/",
  className = "",
  target,
  onClick,
  isExternal = false,
  noPadding = false,
  ...props
}: ILinkBtnProps) => {
  const allClasses = `focus:outline-2 focus:outline-offset-2 flex items-center justify-center w-max capitalize transition-colors rounded-md text-center cursor-pointer disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed relative gap-2 ${noPadding ? "" : "px-8 py-3 border border-transparent rounded-md active:scale-95"} ${className}`;

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    e.stopPropagation();
    onClick?.(e);
  };

  if (isExternal) {
    return (
      <a
        href={href}
        className={allClasses}
        target={target || "_blank"}
        rel="noreferrer"
        onClick={handleClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  // Internal link
  return (
    <Link
      href={href}
      className={allClasses}
      target={target}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
};
