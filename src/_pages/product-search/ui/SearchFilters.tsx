"use client";

import { useState } from "react";
import { AccordionVertical } from "@/shared/ui/AccordionVertical";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import type { ISearchFiltersProps } from "../model/product-search";
import { BrandCheckboxList } from "./filters/BrandCheckboxList";
import { CategoryFilter } from "./filters/CategoryFilter";
import { PriceRangeFilter } from "./filters/PriceRangeFilter";

export const SearchFilters = ({
  categories,
  brands,
  watchedValues,
  setValue,
  handleSubmit,
}: ISearchFiltersProps) => {
  const [expandedBrands, setExpandedBrands] = useState<boolean>(false);
  const [expandedAccordions, setExpandedAccordions] = useState<
    Record<string, boolean>
  >(
    () =>
      categories?.reduce(
        (acc, cat) => ({
          ...acc,
          [cat.topCategory.slug]: cat.subCategories.some(
            (sub) => watchedValues.subCategory[sub.slug],
          ),
        }),
        {},
      ) || {},
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6 hidden xl:block">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-2">Price Range</h3>
        <PriceRangeFilter setValue={setValue} />
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-2">Categories</h3>
        {categories.map((cat) => (
          <CategoryFilter
            key={cat.topCategory.slug}
            category={cat}
            watchedValues={watchedValues}
            setValue={setValue}
            collapsible
            expanded={expandedAccordions[cat.topCategory.slug]}
            onToggle={() =>
              setExpandedAccordions((prev) => ({
                ...prev,
                [cat.topCategory.slug]: !prev[cat.topCategory.slug],
              }))
            }
          />
        ))}
      </div>

      {/* Brands */}
      {brands?.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Brands</h3>

            {brands?.length > 5 && (
              <ButtonBtn
                noPadding={true}
                type="button"
                className="text-sm text-primary font-medium hover:underline cursor-pointer"
                onClick={() => setExpandedBrands((prev) => !prev)}
              >
                {expandedBrands ? "See Less" : "See More"}
              </ButtonBtn>
            )}
          </div>

          <AccordionVertical
            expanded={expandedBrands}
            animate
            duration="150ms"
            previewHeight={200}
          >
            <div className="space-y-1">
              <BrandCheckboxList
                brands={brands}
                watchedValues={watchedValues}
                setValue={setValue}
              />
            </div>
          </AccordionVertical>
        </div>
      )}

      {/* Apply Filters Button */}
      <ButtonBtn type="submit" className="primary-classes!">
        Apply Filters
      </ButtonBtn>
    </form>
  );
};
