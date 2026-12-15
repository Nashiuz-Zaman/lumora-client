"use client";

import { LineChart } from "@/shared/ui/LineChart";
import { useGetCustomerGrowthQuery } from "@/features/view-admin-analytics";
import type { IAnalyticDateParams } from "@/entities/analytics";

interface ICustomerTrendsChartProps {
  dateParams: IAnalyticDateParams;
}

interface ICustomerData {
  date?: string;
  totalCustomers?: number;
}

export const CustomerTrendsChart = ({
  dateParams,
}: ICustomerTrendsChartProps) => {
  const { data, isLoading } = useGetCustomerGrowthQuery(dateParams, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  const rawChartData: ICustomerData[] = data?.success ? data.data : [];
  const categories = rawChartData.map((item) => item.date || "Unknown");
  const values = rawChartData.map((item) => item.totalCustomers || 0);

  return (
    <LineChart
      categories={categories}
      data={values}
      className="grow border border-zinc-200"
      tooltipUnit=""
      isLoading={isLoading}
      seriesName="Customers"
    />
  );
};
