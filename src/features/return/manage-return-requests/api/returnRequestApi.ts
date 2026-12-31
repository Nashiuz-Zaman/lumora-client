import { baseApiSlice } from "@/shared/api/baseApi";
import type { IReturnRequest } from "@/entities/return-request";
import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";

export const returnRequestApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET: Fetch return requests (admin use)
    getReturnRequests: builder.query<
      IApiResponse<
        TQueryDataWithQueryMeta<{ returnRequests: IReturnRequest[] }>
      >,
      object
    >({
      query: (params = {}) => ({
        url: "/return-requests",
        method: "GET",
        params,
      }),
      providesTags: ["ReturnRequests"],
    }),
  }),
  overrideExisting: "throw",
});

export const { useGetReturnRequestsQuery } = returnRequestApiSlice;
