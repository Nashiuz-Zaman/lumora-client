"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { ProductSortOptions } from "@/entities/product";
import { buildUrlWithParams } from "@/shared/lib/utils";
import { csvToBooleanRecord } from "@/shared/lib/utils";
import { getQueryParamsFromSearchParams } from "@/shared/lib/utils";
import { decompressBase64UrlToObject } from "@/shared/lib/utils";
import { useEffect, useMemo, useRef } from "react";
import { useSearchProductsQuery } from "@/entities/product/client";
import { isEqual } from "lodash";
import type { IDecompressedParams, ISearchProductQueriesForm } from "@/entities/product";
import { buildProductSearchQueryParams } from "../lib/buildProductSearchQueryParams";

export const useProductSearchQueries = (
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

  // 6. Manual Submit Logic
  const handleSubmit = form.handleSubmit((data) => {
    pushToUrl({ ...data, page: 1 });
  });

  // 7. API Query Params
  const apiQueryParams = useMemo(() => {
    return buildProductSearchQueryParams(formParamsFromUrl);
  }, [formParamsFromUrl]);

  // --- Fetch products ---
  const { data, isFetching } = useSearchProductsQuery(apiQueryParams);

  return {
    watch: form.watch,
    handleSubmit,
    setValue: form.setValue,
    changePage: (page: number) => {
      pushToUrl({ ...form.getValues(), page });
    },
    products: data?.data?.products ?? [],
    brands: data?.data?.brands ?? [],
    queryMeta: data?.data?.queryMeta,
    isFetching,
  };
};
