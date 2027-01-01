import { useRouter } from "next/navigation";
import { useCallback } from "react";
import type { ICategoryTreeItem } from "@/entities/category/@x/product";
import { buildUrlWithParams } from "@/shared/lib";
import { buildProductSearchQueryParams } from "../lib/build-product-search-query-params";

export type TProductSearchCategoryInput =
  | { type: "subs"; subSlugs: string[] }
  | {
      type: "top";
      topSlug: string;
      categories: ICategoryTreeItem[];
    };

/**
 * Hook for managing product search params and navigation
 */
export const useProductSearchNavigation = () => {
  const router = useRouter();

  /**
   * Returns a boolean record of selected Sub Categories
   */
  const buildSubCategoryBooleanRecord = useCallback(
    (args: TProductSearchCategoryInput): Record<string, boolean> => {
      let subCategorySlugs: string[] = [];

      if (args.type === "subs") {
        subCategorySlugs = args.subSlugs;
      }

      if (args.type === "top") {
        const topCategoryData = args.categories.find(
          (cat) => cat.topCategory.slug === args.topSlug,
        );

        if (topCategoryData) {
          subCategorySlugs = topCategoryData.subCategories.map(
            (sub) => sub.slug,
          );
        }
      }

      const subCategoryRecord: Record<string, boolean> = {};

      subCategorySlugs.forEach((category) => {
        subCategoryRecord[category] = true;
      });

      return subCategoryRecord;
    },
    [],
  );

  /**
   * Handle category click and navigate to search page
   */
  const handleCategoryClick = useCallback(
    (input: TProductSearchCategoryInput) => {
      const subCategory = buildSubCategoryBooleanRecord(input);

      const queryParams = buildProductSearchQueryParams({
        subCategory,
      });

      const url = buildUrlWithParams("/products/s", queryParams);

      router.push(url + "&form=false");
    },
    [router, buildSubCategoryBooleanRecord],
  );

  return {
    handleCategoryClick,
    buildSubCategoryCSVString: buildSubCategoryBooleanRecord,
  };
};
