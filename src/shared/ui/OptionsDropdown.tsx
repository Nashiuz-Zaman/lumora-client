"use client";

import { ReactNode, useCallback, useLayoutEffect, useRef, useState } from "react";
import { useClickOutside } from "@/shared/lib";

type TDropdownPosition =
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left";

interface IOptionsDropdownProps {
  children: ReactNode;
  className?: string;
  show?: boolean;
  setShow?: (show: boolean) => void;
  toggleBtnIdentifier: string;
}

export const OptionsDropdown = ({
  children,
  className = "",
  toggleBtnIdentifier = "",
  show = false,
  setShow = () => {},
}: IOptionsDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] =
    useState<TDropdownPosition>("bottom-right");

  const handleOutsideClick = useCallback(
    (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(toggleBtnIdentifier)) return;

      if (!target.closest(".modal-focus")) {
        setShow(false);
      }
    },
    [setShow, toggleBtnIdentifier],
  );

  useClickOutside(show, handleOutsideClick);

  useLayoutEffect(() => {
    if (!show) return;

    const updatePosition = () => {
      const dropdown = dropdownRef.current;
      if (!dropdown) return;

      const parent = dropdown.parentElement;
      const toggle =
        parent?.querySelector<HTMLElement>(toggleBtnIdentifier) ??
        document.querySelector<HTMLElement>(toggleBtnIdentifier);

      if (!toggle) return;

      const toggleRect = toggle.getBoundingClientRect();
      const dropdownWidth = dropdown.offsetWidth;
      const dropdownHeight = dropdown.offsetHeight;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const viewportPadding = 8;

      const fitsBottom =
        toggleRect.bottom + dropdownHeight + viewportPadding <= viewportHeight;
      const fitsTop =
        toggleRect.top - dropdownHeight - viewportPadding >= 0;

      const verticalPosition =
        fitsBottom || (!fitsBottom && !fitsTop) ? "bottom" : "top";

      const fitsRight =
        toggleRect.right - dropdownWidth >= viewportPadding &&
        toggleRect.right <= viewportWidth - viewportPadding;
      const fitsLeft =
        toggleRect.left >= viewportPadding &&
        toggleRect.left + dropdownWidth <= viewportWidth - viewportPadding;

      const horizontalPosition =
        fitsRight
          ? "right"
          : fitsLeft
            ? "left"
            : toggleRect.right - dropdownWidth >= 0
              ? "right"
              : "left";

      setPosition(
        `${verticalPosition}-${horizontalPosition}` as TDropdownPosition,
      );
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [show, toggleBtnIdentifier]);

  if (!show) return null;

  const positionClasses: Record<TDropdownPosition, string> = {
    "bottom-right": "-bottom-1 right-0 translate-y-full",
    "bottom-left": "-bottom-1 left-0 translate-y-full",
    "top-right": "-top-1 right-0 -translate-y-full",
    "top-left": "-top-1 left-0 -translate-y-full",
  };

  return (
    <div
      ref={dropdownRef}
      className={`modal-focus w-48 p-5 bg-white shadow-md absolute rounded-lg border border-zinc-200 ${positionClasses[position]} ${className}`}
    >
      {children}
    </div>
  );
};
