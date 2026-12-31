"use client";

import { AreaChart } from "@/shared/ui/AreaChart";
import { useGetRevenueTrendsQuery } from "@/features/view-admin-analytics";
import type { IAnalyticDateParams } from "@/entities/analytics";

interface IRevenueTrendsChartProps {
  dateParams: IAnalyticDateParams;
  className?: string;
}

export const RevenueTrendsChart = ({
  dateParams,
  className = "",
}: IRevenueTrendsChartProps) => {
  const { data, isFetching } = useGetRevenueTrendsQuery(dateParams, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  // API returns an array of { date, totalRevenue }
  const rawChartData = data?.success ? (data.data ? data.data : []) : [];

  const categories = rawChartData.map((item) => item.date || "Unknown");
  const values = rawChartData.map((item) => item.totalRevenue ?? 0);

  return (
    <AreaChart
      categories={categories}
      data={values}
      color="#22C55E"
      tooltipUnit=" USD"
      className={className}
      isLoading={isFetching}
      seriesName="Revenue"
    />
  );
};
