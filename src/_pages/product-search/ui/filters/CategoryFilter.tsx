"use client";

import { AccordionVertical } from "@/shared/ui/AccordionVertical";
import type { ICategoryTreeItem } from "@/entities/category";
import type { UseFormSetValue } from "react-hook-form";
import type { ISearchProductQueriesForm } from "../../model/product-search";

interface ICategoryFilterProps {
  category: ICategoryTreeItem;
  watchedValues: ISearchProductQueriesForm;
  setValue: UseFormSetValue<ISearchProductQueriesForm>;
  collapsible?: boolean;
  expanded?: boolean;
  onToggle?: () => void;
}

export const CategoryFilter = ({
  category,
  watchedValues,
  setValue,
  collapsible = false,
  expanded = false,
  onToggle,
}: ICategoryFilterProps) => {
  const { topCategory, subCategories } = category;

  const allSubChecked = subCategories.every(
    (sub) => watchedValues.subCategory[sub.slug],
  );
  const someSubChecked = subCategories.some(
    (sub) => watchedValues.subCategory[sub.slug],
  );

  const handleToggleAll = (checked: boolean) => {
    subCategories.forEach((sub) =>
      setValue(`subCategory.${sub.slug}`, checked),
    );
  };

  const subCategoryList = (
    <div
      className={
        collapsible
          ? "flex flex-col space-y-1 pl-4"
          : "pl-6 mt-1 space-y-1"
      }
    >
      {subCategories.map((sub) => (
        <label
          key={sub.slug}
          className={`flex items-center gap-2 ${collapsible ? "pl-4" : ""}`}
        >
          <input
            type="checkbox"
            checked={!!watchedValues.subCategory[sub.slug]}
            onChange={(e) =>
              setValue(`subCategory.${sub.slug}`, e.target.checked)
            }
          />
          {sub.title}
        </label>
      ))}
    </div>
  );

  if (!collapsible) {
    return (
      <div className="pl-2">
        <label className="flex items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={allSubChecked || someSubChecked}
            onChange={(e) => handleToggleAll(e.target.checked)}
          />
          {topCategory.title}
        </label>
        {subCategoryList}
      </div>
    );
  }

  return (
    <div className="mb-2">
      {/* Top Category Title and Checkbox */}
      <div
        className="flex items-center justify-between cursor-pointer mb-1"
        onClick={onToggle}
      >
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={allSubChecked || someSubChecked}
            onChange={(e) => handleToggleAll(e.target.checked)}
            onClick={(e) => e.stopPropagation()}
          />
          <span className="font-semibold">{topCategory.title}</span>
        </label>
        <span>{expanded ? "-" : "+"}</span>
      </div>

      {/* Accordion for Subcategories */}
      <AccordionVertical expanded={expanded} animate duration="150ms">
        {subCategoryList}
      </AccordionVertical>
    </div>
  );
};
