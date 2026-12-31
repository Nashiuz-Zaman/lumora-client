import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import type {
  ICancelOrdersAdminArgs,
  ICancelOrdersCustomerArgs,
  IMarkOrderShippedArgs,
  IOrder,
  IOrderQueriesParams,
} from "@/entities/order";
import { baseApiSlice } from "@/shared/api/baseApi";

export const orderApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrdersPrivate: builder.query<
      IApiResponse<TQueryDataWithQueryMeta<{ orders: IOrder[] }>>,
      Partial<IOrderQueriesParams>
    >({
      query: (params) => ({
        url: "/orders/admin",
        method: "GET",
        params: {
          ...params,
        },
      }),
    }),

    getOrdersForCustomer: builder.query<
      IApiResponse<TQueryDataWithQueryMeta<{ orders: IOrder[] }>>,
      Partial<IOrderQueriesParams>
    >({
      query: (params) => ({
        url: "/orders/customers",
        method: "GET",
        params: {
          ...params,
        },
      }),
    }),

    markOrderShipped: builder.mutation<IApiResponse, IMarkOrderShippedArgs>({
      query: (data) => ({
        url: `/orders/shipping-details`,
        method: "PATCH",
        data,
      }),
    }),

    markOrdersDelivered: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/orders/delivered",
        method: "PATCH",
        data,
      }),
    }),

    cancelOrdersAdmin: builder.mutation<IApiResponse, ICancelOrdersAdminArgs>({
      query: (data) => ({
        url: `/orders/admin/cancel`,
        method: "PATCH",
        data,
      }),
    }),

    cancelOrdersCustomer: builder.mutation<
      IApiResponse,
      ICancelOrdersCustomerArgs
    >({
      query: (data) => ({
        url: `/orders/customer/cancel`,
        method: "PATCH",
        data,
      }),
    }),

    archiveOrders: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/orders/archive",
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
  useGetOrdersForCustomerQuery,
  useGetOrdersPrivateQuery,
  useMarkOrderShippedMutation,
  useCancelOrdersAdminMutation,
  useCancelOrdersCustomerMutation,
  useArchiveOrdersMutation,
  useMarkOrdersDeliveredMutation,
} = orderApiSlice;
