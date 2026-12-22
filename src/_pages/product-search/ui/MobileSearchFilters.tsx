"use client";

import { useState } from "react";
import { AccordionVertical } from "@/shared/ui/AccordionVertical";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { CloseIcon } from "@/shared/ui/icons/CloseIcon";
import type { ISearchFiltersProps } from "../model/product-search";
import { BrandCheckboxList } from "./filters/BrandCheckboxList";
import { CategoryFilter } from "./filters/CategoryFilter";
import { PriceRangeFilter } from "./filters/PriceRangeFilter";

export const MobileSearchFilters = ({
  categories,
  brands,
  watchedValues,
  setValue,
  handleSubmit,
}: ISearchFiltersProps) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [expandedBrands, setExpandedBrands] = useState(false);

  const toggleAccordion = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <div className="block xl:hidden w-full border-b border-zinc-200">
      {/* Toggle button */}
      <div className="pb-3 flex justify-between items-center">
        <span className="font-semibold text-lg">Filters</span>
        <button
          onClick={() => setFiltersOpen((prev) => !prev)}
          className="text-primary font-medium"
        >
          {filtersOpen ? <CloseIcon className="text-xl" /> : "Open"}
        </button>
      </div>

      {/* Filter dropdown */}
      {filtersOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border-t border-zinc-200 space-y-4 py-4"
        >
          {/* Price Range */}
          <div>
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAccordion("price")}
            >
              <h3 className="font-semibold">Price Range</h3>
              <span>{expanded === "price" ? "−" : "+"}</span>
            </div>
            <AccordionVertical
              expanded={expanded === "price"}
              animate
              duration="200ms"
            >
              <div className="mt-2">
                <PriceRangeFilter setValue={setValue} />
              </div>
            </AccordionVertical>
          </div>

          {/* Categories */}
          <div>
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAccordion("categories")}
            >
              <h3 className="font-semibold">Categories</h3>
              <span>{expanded === "categories" ? "−" : "+"}</span>
            </div>
            <AccordionVertical
              expanded={expanded === "categories"}
              animate
              duration="200ms"
            >
              <div className="mt-2 space-y-2">
                {categories.map((cat) => (
                  <CategoryFilter
                    key={cat.topCategory.slug}
                    category={cat}
                    watchedValues={watchedValues}
                    setValue={setValue}
                  />
                ))}
              </div>
            </AccordionVertical>
          </div>

          {/* Brands */}
          <div>
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleAccordion("brands")}
            >
              <h3 className="font-semibold">Brands</h3>
              <span>{expanded === "brands" ? "−" : "+"}</span>
            </div>
            <AccordionVertical
              expanded={expanded === "brands"}
              animate
              duration="200ms"
            >
              <div className="mt-2 space-y-1">
                <BrandCheckboxList
                  brands={brands.slice(0, expandedBrands ? brands.length : 5)}
                  watchedValues={watchedValues}
                  setValue={setValue}
                />
                {brands.length > 5 && (
                  <ButtonBtn
                    noPadding={true}
                    type="button"
                    className="text-sm text-primary font-medium hover:underline"
                    onClick={() => setExpandedBrands((prev) => !prev)}
                  >
                    {expandedBrands ? "See Less" : "See More"}
                  </ButtonBtn>
                )}
              </div>
            </AccordionVertical>
          </div>

          {/* Apply Button */}
          <ButtonBtn type="submit" className="primary-classes! w-full">
            Apply Filters
          </ButtonBtn>
        </form>
      )}
    </div>
  );
};
