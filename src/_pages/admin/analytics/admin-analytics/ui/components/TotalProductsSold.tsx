"use client";

import { MetricCard } from "./MetricCard";
import { useGetTotalProductsSoldQuery } from "@/features/view-admin-analytics";

export const TotalProductsSold = () => {
  const { data, isFetching } = useGetTotalProductsSoldQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  return (
    <MetricCard
      title="Total Products Sold"
      value={data?.data?.totalProductsSold}
      isLoading={isFetching}
    />
  );
};
