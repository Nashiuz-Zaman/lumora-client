"use client";

import { useState } from "react";
import { useBackdrop } from "@/shared/lib/backdrop";

export const useModal = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { openBackdrop, closeBackdrop } = useBackdrop();

  const openModal = (): void => {
    openBackdrop();
    setIsModalOpen(true);
  };

  const closeModal = (): void => {
    closeBackdrop();
    setIsModalOpen(false);
  };

  return { openModal, closeModal, isModalOpen };
};
