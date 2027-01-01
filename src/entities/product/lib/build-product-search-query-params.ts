import { ProductSortOptions } from "../config/constants";
import type { IDecompressedParams } from "../api/product-search-filter-params";
import { cleanObject } from "@/shared/lib";
import { compressObjectToBase64Url } from "@/shared/lib";
import { booleanRecordToCsv } from "@/shared/lib";
import type { IMultipleResourceQueryParams } from "@/shared/lib";

export interface IProductSearchQueryValues {
  subCategory?: Record<string, boolean>;
  brand?: Record<string, boolean>;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
  page?: number;
  search?: string;
}

export const buildProductSearchQueryParams = (
  values: IProductSearchQueryValues,
  form?: boolean,
): IMultipleResourceQueryParams => {
  const {
    subCategory = {},
    brand = {},
    priceMin = 0,
    priceMax = 50000,
    sort = `-${ProductSortOptions[1].value}`,
    page = 1,
    search = "",
  } = values;

  return cleanObject({
    page,
    search,
    form,
    q: compressObjectToBase64Url<IDecompressedParams>(
      cleanObject({
        subCategory: booleanRecordToCsv(subCategory),
        brand: booleanRecordToCsv(brand),
        priceMin,
        priceMax,
        sort,
      }),
    ),
  }) as IMultipleResourceQueryParams;
};
