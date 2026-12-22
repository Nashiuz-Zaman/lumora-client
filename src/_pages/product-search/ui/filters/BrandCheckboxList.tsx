"use client";

import type { UseFormSetValue } from "react-hook-form";
import type { ISearchProductQueriesForm } from "../../model/product-search";

interface IBrandCheckboxListProps {
  brands: string[];
  watchedValues: ISearchProductQueriesForm;
  setValue: UseFormSetValue<ISearchProductQueriesForm>;
}

export const BrandCheckboxList = ({
  brands,
  watchedValues,
  setValue,
}: IBrandCheckboxListProps) => {
  return (
    <>
      {brands.map((brand) => (
        <label key={brand} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={!!watchedValues.brand[brand]}
            onChange={(e) => setValue(`brand.${brand}`, e.target.checked)}
          />
          {brand}
        </label>
      ))}
    </>
  );
};
