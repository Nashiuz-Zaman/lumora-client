import { DonutChart } from "@/shared/ui/DonutChart";
import { useGetTopCategorySalesPercentageQuery } from "@/features/view-admin-analytics";
import type { IAnalyticDateParams } from "@/entities/analytics";

export const TopCategorySalesPercentageChart = ({
  dateParams,
}: {
  dateParams: IAnalyticDateParams;
}) => {
  const { data, isLoading } = useGetTopCategorySalesPercentageQuery(
    dateParams,
    {
      refetchOnMountOrArgChange: true,
    }
  );

  const chartData = data?.data ?? [];

  // Single pass through the data
  const { categories, values } = chartData.reduce(
    (acc, item) => ({
      categories: [...acc.categories, item.categoryName],
      values: [...acc.values, item.percentage],
    }),
    { categories: [] as string[], values: [] as number[] }
  );

  return (
    <DonutChart
      className="border border-zinc-200 w-full grow"
      data={values}
      labels={categories}
      tooltipUnit="%"
      isLoading={isLoading}
      showLegend
    />
  );
};
