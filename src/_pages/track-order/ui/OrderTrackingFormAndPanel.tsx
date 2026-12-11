"use client";

import { useSearchParams } from "next/navigation";

import { OrderTrackingForm } from "./OrderTrackingForm";
import { OrderTrackingPanel } from "./OrderTrackingPanel";
import { useTrackOrderQuery } from "@/features/order-tracking";

export const OrderTrackingFormAndPanel = () => {
  const searchParams = useSearchParams();
  const id = searchParams?.get("id");

  const { data, isFetching, isError } = useTrackOrderQuery(
    { orderId: id ?? "" },
    {
      skip: !id,
      refetchOnMountOrArgChange: true,
    },
  );

  const order = data?.success ? data.data?.order : undefined;
  const hasError = isError || (data !== undefined && !data.success);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[25rem_auto] gap-10 min-h-80">
      <OrderTrackingForm />
      <OrderTrackingPanel
        orderData={order}
        isLoading={isFetching}
        hasError={hasError}
      />
    </div>
  );
};
