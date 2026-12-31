import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import type { IGetProductsParams } from "./get-products-query-params";
import type { IProduct } from "../model/types";

export const productAdminApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProductsAdmin: builder.query<
      IApiResponse<TQueryDataWithQueryMeta<{ products: IProduct[] }>>,
      IGetProductsParams
    >({
      query: (params = {}) => ({
        url: `/products/admin`,
        method: "GET",
        params: { limit: 10, ...params },
      }),
      providesTags: (_result, _error, params) => [
        {
          type: "ProductsAdmin",
          id: JSON.stringify({ limit: 10, ...params }),
        },
      ],
    }),
  }),
  overrideExisting: "throw",
});

export const { useGetProductsAdminQuery } = productAdminApiSlice;
