"use client";


import { RefsContext } from "@/shared/lib/refs";
import type { IRefsContext } from "@/shared/lib/refs";
import { useContext } from "react";

export const useRefState = (): IRefsContext => {
  const context = useContext(RefsContext);

  if (!context) {
    throw new Error("useRefs must be used within a <RefsProvider>");
  }

  return context;
};
