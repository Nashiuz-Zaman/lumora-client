"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { ProductSortOptions } from "@/entities/product";
import { buildUrlWithParams } from "@/shared/lib/utils";
import { csvToBooleanRecord } from "@/shared/lib/utils";
import { getQueryParamsFromSearchParams } from "@/shared/lib/utils";
import { decompressBase64UrlToObject } from "@/shared/lib/utils";
import { useEffect, useMemo, useRef } from "react";
import { useSearchProductsQuery } from "@/entities/product";
import { isEqual } from "lodash";
import type { IDecompressedParams } from "@/entities/product";
import { buildProductSearchQueryParams } from "@/features/product-search";
import type { ISearchProductQueriesForm } from "./product-search";

export const useProductSearchPage = (
  resultsHeadingRef: React.RefObject<HTMLHeadingElement | null>,
) => {
  const searchParams = useSearchParams();
  const path = usePathname();
  const previousSubCategoryRef = useRef<string>("");

  // 1. Extract values from URL (The Source of Truth)
  const formParamsFromUrl: ISearchProductQueriesForm = useMemo(() => {
    const rawQueryParams = getQueryParamsFromSearchParams(searchParams, [
      "page",
      "search",
      "q",
      "form",
    ]);

    const q = typeof rawQueryParams.q === "string" ? rawQueryParams.q : "";

    let decompressed: IDecompressedParams | null = null;

    if (q) {
      decompressed = decompressBase64UrlToObject<IDecompressedParams>(q);
    }

    const currentSubCategory = decompressed?.subCategory ?? "";

    const shouldResetBrands =
      previousSubCategoryRef.current &&
      previousSubCategoryRef.current !== currentSubCategory;

    previousSubCategoryRef.current = currentSubCategory;

    return {
      page: Number(rawQueryParams.page) || 1,
      search: String(rawQueryParams.search) ?? "",
      priceMax: decompressed?.priceMax ?? 50000,
      priceMin: decompressed?.priceMin ?? 0,
      sort: decompressed?.sort ?? `-${ProductSortOptions[1].value}`,
      subCategory: csvToBooleanRecord(currentSubCategory) ?? {},
      brand: shouldResetBrands
        ? {}
        : (csvToBooleanRecord(decompressed?.brand) ?? {}),
    };
  }, [searchParams]);

  // 2. Initialize RHF
  const form = useForm<ISearchProductQueriesForm>({
    defaultValues: formParamsFromUrl,
  });

  // 3. If URL changes (for example back button), update form fields
  useEffect(() => {
    const currentValues = form.getValues();

    if (!isEqual(currentValues, formParamsFromUrl)) {
      form.reset(formParamsFromUrl);
    }

    // Smooth scroll to the results heading
    if (resultsHeadingRef.current) {
      resultsHeadingRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [formParamsFromUrl, form, resultsHeadingRef]);

  // 4. URL Update Logic
  const pushToUrl = (
    values: ISearchProductQueriesForm,
    form: boolean = true,
  ) => {
    const urlParams = buildProductSearchQueryParams(values, form);

    const newUrl = buildUrlWithParams(path, urlParams);

    // Updates the URL in the address bar WITHOUT triggering Next.js server actions
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", newUrl);

      // Dispatch a popstate event so useSearchParams() knows the URL changed
      window.dispatchEvent(new Event("popstate"));
    }
  };

  // 5. Manual Submit Logic
  const handleSubmit = form.handleSubmit((data) => {
    pushToUrl({ ...data, page: 1 });
  });

  // 6. API Query Params
  const apiQueryParams = useMemo(() => {
    return buildProductSearchQueryParams(formParamsFromUrl);
  }, [formParamsFromUrl]);

  // 7. Fetch products
  const { data, isFetching } = useSearchProductsQuery(apiQueryParams);

  const products = data?.data?.products ?? [];
  const brands = data?.data?.brands ?? [];
  const queryMeta = data?.data?.queryMeta;

  // 8. View-model: pagination and results summary derived from queryMeta
  const paginationSummary = useMemo(() => {
    const page = queryMeta?.page ?? 1;
    const limit = queryMeta?.limit ?? products.length;
    const total = queryMeta?.total ?? products.length;
    const totalPages = queryMeta?.totalPages ?? 0;

    return { page, limit, total, totalPages };
  }, [queryMeta, products.length]);

  const resultsSummary = useMemo(() => {
    if (products.length === 0) return "No products found";

    const { page, limit, total } = paginationSummary;
    const firstProductNumber = (page - 1) * limit + 1;
    const lastProductNumber = Math.min(page * limit, total);

    return `Showing ${firstProductNumber}–${lastProductNumber} of ${total} products`;
  }, [paginationSummary, products.length]);

  return {
    watch: form.watch,
    handleSubmit,
    setValue: form.setValue,
    changePage: (page: number) => {
      pushToUrl({ ...form.getValues(), page });
    },
    products,
    brands,
    queryMeta,
    paginationSummary,
    resultsSummary,
    isFetching,
  };
};
