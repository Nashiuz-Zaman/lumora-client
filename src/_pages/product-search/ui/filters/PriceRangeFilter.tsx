"use client";

import { InputFieldMinMax } from "@/shared/ui/InputFieldMinMax";
import type { UseFormSetValue } from "react-hook-form";
import type { ISearchProductQueriesForm } from "../../model/product-search";

interface IPriceRangeFilterProps {
  setValue: UseFormSetValue<ISearchProductQueriesForm>;
}

export const PriceRangeFilter = ({ setValue }: IPriceRangeFilterProps) => {
  return (
    <InputFieldMinMax
      min={0}
      max={50000}
      prefix="$"
      labelMin="Min Price"
      labelMax="Max Price"
      onChange={(minVal, maxVal) => {
        setValue("priceMin", minVal);
        setValue("priceMax", maxVal);
      }}
    />
  );
};
