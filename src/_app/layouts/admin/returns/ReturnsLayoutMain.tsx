"use client";

import { ReactNode } from "react";

// Shared components
import { TopPanel } from "@/features/view-admin-analytics";
import { ReturnRequestModal } from "@/features/return/process-return-request";

export const ReturnsLayoutMain = ({ children }: { children: ReactNode }) => {
  return (
    <div className="h-full flex flex-col">
      {/* Reusable top panel */}
      <TopPanel />

      <ReturnRequestModal />

      {/* Main content */}
      <div className="grow flex flex-col overflow-y-auto">{children}</div>
    </div>
  );
};
