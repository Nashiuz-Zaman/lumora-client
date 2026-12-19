"use client";

import {
  MobileSearchFilters,
  SearchFilters,
  useProductSearchQueries,
} from "@/features/product-search";
import { QuickViewProductCard } from "@/features/product-quick-view";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { Pagination } from "@/shared/ui/Pagination";
import { SortDropdown } from "@/shared/ui/SortDropdown";
import { useGetCategoryTreeQuery } from "@/entities/category/client";
import { ProductSortOptions } from "@/entities/product";
import { useRef } from "react";

export const ProductSearchPage = () => {
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const { data: categories } = useGetCategoryTreeQuery();
  const {
    handleSubmit,
    setValue,
    brands,
    products,
    isFetching,
    queryMeta,
    changePage,
    watch,
  } = useProductSearchQueries(resultsHeadingRef);

  const watchedValues = watch();

  if (!categories) return null;

  const total = queryMeta?.total ?? products.length;
  const page = queryMeta?.page ?? 1;
  const limit = queryMeta?.limit ?? products.length;
  const totalPages = queryMeta?.totalPages ?? 0;
  const firstProductNumber = products.length > 0 ? (page - 1) * limit + 1 : 0;
  const lastProductNumber = Math.min(page * limit, total);

  return (
    <InnerContainer className="my-10 3xl:my-14">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_4fr] gap-16">
        {/* Left Column - Filters */}
        <SearchFilters
          categories={categories}
          brands={brands}
          watchedValues={watchedValues}
          setValue={setValue}
          handleSubmit={handleSubmit}
        />

        <MobileSearchFilters
          categories={categories}
          brands={brands}
          watchedValues={watchedValues}
          setValue={setValue}
          handleSubmit={handleSubmit}
        />

        {/* Right Column - Products */}
        <div>
          <SortDropdown
            onUpdate={(value) => {
              if (!value) return;
              setValue("sort", value);
            }}
            selected={watchedValues.sort ?? ""}
            options={[...ProductSortOptions]}
            buttonLabel="Sort Products"
            className="ml-auto"
          />

          <div className="flex flex-col gap-4">
            {/* ------------------- */}
            {/* Results Summary */}
            <div className="text-sm">
              <h2
                ref={resultsHeadingRef}
                className="text-2xl font-semibold mb-2 scroll-mt-80!"
              >
                Results
              </h2>
              <p className="text-zinc-500">
                {products.length > 0
                  ? `Showing ${firstProductNumber}–${lastProductNumber} of ${total} products`
                  : "No products found"}
              </p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-10 xl:gap-y-16 mt-12 mb-8">
              {isFetching
                ? Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-48 bg-zinc-200 animate-pulse rounded"
                    />
                  ))
                : products.map((product) => (
                    <QuickViewProductCard key={product._id} data={product} />
                  ))}
            </div>

            {/* Pagination */}
            {totalPages > 0 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                setCurrentPage={changePage}
                className="mt-auto pt-7"
              />
            )}
          </div>
        </div>
      </div>
    </InnerContainer>
  );
};
