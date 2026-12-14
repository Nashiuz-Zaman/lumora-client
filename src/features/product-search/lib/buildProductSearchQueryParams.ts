import { ProductSortOptions } from "@/entities/product";
import { cleanObject } from "@/shared/lib/utils";
import { compressObjectToBase64Url } from "@/shared/lib/utils";
import { booleanRecordToCsv } from "@/shared/lib/utils";
import type { ISearchProductQueriesForm, IDecompressedParams } from "@/entities/product";
import type { IMultipleResourceQueryParams } from "@/shared";

export const buildProductSearchQueryParams = (
  values: Partial<ISearchProductQueriesForm>,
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
