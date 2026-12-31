"use client";

import { MetricCard } from "./MetricCard";
import { formatPrice } from "@/shared/lib/utils";
import { useGetTotalRevenueQuery } from "@/features/view-admin-analytics";

export const TotalRevenue = () => {
  const { data, isFetching } = useGetTotalRevenueQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  return (
    <MetricCard
      title="Total Revenue"
      value={data?.data?.revenue}
      isLoading={isFetching}
      formatter={formatPrice}
      gradientText={true}
    />
  );
};
