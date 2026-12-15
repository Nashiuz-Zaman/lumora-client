"use client";

import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { CurProducts } from "./CurProducts";
import { OrderActivity } from "./OrderActivity";
import { OrderTrackingHeader } from "./OrderTrackingHeader";
import { ProgressTracker } from "./ProgressTracker";
import type { TTrackOrderData } from "@/features/order-tracking";
import { orderProgressSteps } from "../model/orderProgressSteps";

interface IOrderTrackingPanelProps {
  orderData?: TTrackOrderData;
  isLoading?: boolean;
  hasError?: boolean;
}

export const OrderTrackingPanel = ({
  orderData,
  isLoading = false,
  hasError = false,
}: IOrderTrackingPanelProps) => {
  if (isLoading) {
    return (
      <div className="h-full relative">
        <LoadingSpinner centered />
      </div>
    );
  }

  if (hasError) {
    return (
      <div
        className="flex min-h-80 items-center justify-center rounded-md border border-zinc-200 bg-white p-6 text-center text-red-600"
        role="alert"
      >
        Unable to load this order. Check the order ID and try again.
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden border border-zinc-200 rounded-md bg-white">
      {/* Header */}
      <OrderTrackingHeader order={orderData} />

      {/* Progress Tracker */}
      <ProgressTracker
        stages={orderProgressSteps}
        activeId={orderData?.status ?? 0}
        className="my-14 mx-auto"
      />

      {/* Ordered Products */}
      <CurProducts data={orderData?.items ?? []} />

      {/* Order Activity */}
      <OrderActivity activities={orderData?.activities ?? []} />
    </div>
  );
};
