import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import type { ISearchbarResultProduct } from "./searchbar-product-response";

const searchProductSuggestionsApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    searchProductSuggestions: builder.query<
      IApiResponse<
        TQueryDataWithQueryMeta<{
          products: ISearchbarResultProduct[];
        }>
      >,
      string
    >({
      query: (searchText) => ({
        url: "/products/search",
        method: "GET",
        params: {
          limitFields: "title,defaultImage,slug",
          limit: 10,
          page: 1,
          search: searchText,
        },
      }),
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: "throw",
});

export const { useLazySearchProductSuggestionsQuery } = searchProductSuggestionsApi;
