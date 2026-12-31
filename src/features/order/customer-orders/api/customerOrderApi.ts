import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import type {
  ICancelOrdersCustomerArgs,
  IOrder,
  IOrderQueriesParams,
} from "@/entities/order";
import { baseApiSlice } from "@/shared/api/baseApi";

export const customerOrderApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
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
  }),
  overrideExisting: "throw",
});

// ----------
// Exports
// ----------
export const {
  useGetOrdersForCustomerQuery,
  useCancelOrdersCustomerMutation,
} = customerOrderApiSlice;
