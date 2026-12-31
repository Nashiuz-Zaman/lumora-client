"use client";

import { formatPrice } from "@/shared/lib/utils";
import { MetricCard } from "./MetricCard";
import { useGetAverageOrderTotalQuery } from "@/features/view-admin-analytics";

export const AverageOrderTotal = () => {
  const { data, isFetching } = useGetAverageOrderTotalQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  return (
    <MetricCard
      title="Average Order Total"
      value={data?.data?.averageOrderTotal}
      isLoading={isFetching}
      formatter={formatPrice}
    />
  );
};
