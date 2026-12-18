"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";

interface IToggleCollectionProductSelectionButtonProps {
  isAllSelected: boolean;
  disabled: boolean;
  onClick: () => void;
}

export const ToggleCollectionProductSelectionButton = ({
  isAllSelected,
  disabled,
  onClick,
}: IToggleCollectionProductSelectionButtonProps) => (
  <ButtonBtn
    noPadding={true}
    disabled={disabled}
    onClick={onClick}
    className="font-inherit text-lg"
  >
    {isAllSelected ? "Deselect All" : "Select All"}
  </ButtonBtn>
);
