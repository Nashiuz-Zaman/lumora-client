"use client";

import { ColumnChartDual } from "@/shared/ui/ColumnChartDual";
import { useGetOrderTrendsCombinedQuery } from "@/features/view-admin-analytics";
import type { IAnalyticDateParams } from "@/entities/analytics";

interface IOrderTrendsChartProps {
  dateParams: IAnalyticDateParams;
  className?: string;
}

export const OrderCombinedTrendsChart = ({
  dateParams,
}: IOrderTrendsChartProps) => {
  const { data, isLoading } = useGetOrderTrendsCombinedQuery(dateParams, {
    refetchOnMountOrArgChange: true,
  });

  const placedTrends = data?.success ? data.data!.placedTrends : [];
  const cancelledTrends = data?.success ? data.data!.cancelledTrends : [];

  // Extract the categories (dates)
  const categories = placedTrends.map((item) => item.date);

  const series = [
    {
      name: "Placed Orders",
      data: placedTrends.map((item) => item.totalOrders || 0),
    },
    {
      name: "Cancelled Orders",
      data: cancelledTrends.map((item) => item.totalOrders || 0),
    },
  ];

  return (
    <ColumnChartDual
      labels={categories}
      series={series}
      colors={["#22C55E", "#EF4444"]}
      className="border border-zinc-200"
      isLoading={isLoading}
    />
  );
};
