"use client";

import { SelectField } from "@/shared/ui/SelectField";

interface ISelectOption {
  text: string;
  value: string;
}

const months: ISelectOption[] = [
  { text: "All", value: "all" },
  { text: "January", value: "1" },
  { text: "February", value: "2" },
  { text: "March", value: "3" },
  { text: "April", value: "4" },
  { text: "May", value: "5" },
  { text: "June", value: "6" },
  { text: "July", value: "7" },
  { text: "August", value: "8" },
  { text: "September", value: "9" },
  { text: "October", value: "10" },
  { text: "November", value: "11" },
  { text: "December", value: "12" },
];

const currentYear = new Date().getFullYear();

const years: ISelectOption[] = Array.from({ length: 10 }, (_, i) => {
  const y = currentYear - i;
  return { text: `${y}`, value: `${y}` };
});

years.unshift({ text: "All", value: "all" });

interface IAnalyticsFiltersProps {
  month: string;
  year: string;
  onMonthChange: (value: string) => void;
  onYearChange: (value: string) => void;
}

export const AnalyticsFilters = ({
  month,
  year,
  onMonthChange,
  onYearChange,
}: IAnalyticsFiltersProps) => {
  return (
    <div className="flex items-center gap-4">
      <SelectField
        className="w-[12rem]!"
        selectClassName="!rounded-lg"
        placeholder="Select Month"
        value={month}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onMonthChange(e.target.value)
        }
        options={months}
      />
      <SelectField
        className="w-[12rem]!"
        selectClassName="!rounded-lg"
        placeholder="Select Year"
        value={year}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          onYearChange(e.target.value)
        }
        options={years}
      />
    </div>
  );
};
