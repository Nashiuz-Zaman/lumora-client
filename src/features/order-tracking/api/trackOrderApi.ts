import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse } from "@/shared/api/types";
import type { TTrackOrderData } from "./track-order-response";

const trackOrderApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    trackOrder: builder.query<
      IApiResponse<{ order: TTrackOrderData }>,
      { orderId: string }
    >({
      query: ({ orderId }) => ({
        url: `/orders/track/${encodeURIComponent(orderId)}`,
        method: "GET",
      }),
    }),
  }),
  overrideExisting: "throw",
});

export const { useTrackOrderQuery } = trackOrderApi;
