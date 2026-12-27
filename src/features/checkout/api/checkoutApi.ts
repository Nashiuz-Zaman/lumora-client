import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse } from "@/shared";
import type { IOrder } from "@/entities/order";

export const checkoutApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    placeOrder: builder.mutation<IApiResponse<{ paymentUrl: string }>, IOrder>({
      query: (orderData) => ({
        url: `/orders/`,
        method: "POST",
        data: orderData,
      }),
    }),
  }),
  overrideExisting: "throw",
});

export const { usePlaceOrderMutation } = checkoutApiSlice;
