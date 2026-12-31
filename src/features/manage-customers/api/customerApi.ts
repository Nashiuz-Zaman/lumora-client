import type { IApiResponse } from "@/shared";
import type { TPaginatedCustomers } from "@/entities/customer";
import { baseApiSlice } from "@/shared/api/baseApi";

export type TCustomerListQueryParams = Record<string, unknown>;

export const customerApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerList: builder.query<
      IApiResponse<TPaginatedCustomers>,
      TCustomerListQueryParams | void
    >({
      query: (params) => ({
        url: "/customers",
        method: "GET",
        params,
      }),
    }),

    // ----------------------------- Block Customers -----------------------------
    blockCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/block",
        method: "PATCH",
        data,
      }),
    }),

    // ----------------------------- Unblock Customers -----------------------------
    unblockCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/unblock",
        method: "PATCH",
        data,
      }),
    }),

    // ----------------------------- Delete Customers -----------------------------
    deleteCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/delete",
        method: "PATCH",
        data,
      }),
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Exports
// ----------
export const {
  useGetCustomerListQuery,
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
  useDeleteCustomersMutation,
} = customerApiSlice;
