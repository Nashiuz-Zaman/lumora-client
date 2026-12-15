"use client";

import { CartStateContext } from "./cartStateContext";
import type { ICartStateContext } from "./cartStateContext";
import { useContext } from "react";

export const useCartState = (): ICartStateContext => {
  const context = useContext(CartStateContext);

  if (!context) {
    throw new Error("useCartState must be used within a <CartStateProvider>");
  }

  return context;
};
