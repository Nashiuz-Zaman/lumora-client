import { baseApiSlice } from "@/shared/api";
import type { TPopulatedReturnRequest } from "../model/populated-return-request";
import type { IApiResponse } from "@/shared/api";

export const processReturnRequestApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET: Fetch single return request by ID
    getReturnRequest: builder.query<
      IApiResponse<{ returnRequest: Partial<TPopulatedReturnRequest> }>,
      { id: string; limitFields?: string; populate?: string }
    >({
      query: ({ id, limitFields, populate }) => ({
        url: `/return-requests/${id}`,
        method: "GET",
        params: {
          ...(limitFields && { limitFields }),
          ...(populate && { populate }),
        },
      }),
    }),

    // PATCH: Approve return request (optionally with refundAmount)
    approveReturnRequest: builder.mutation<
      IApiResponse,
      { id: string; refundAmount: number }
    >({
      query: ({ id, refundAmount }) => ({
        url: `/return-requests/approve/${id}`,
        method: "PATCH",
        data: refundAmount !== undefined ? { refundAmount } : {},
      }),
      invalidatesTags: ["ReturnRequests"],
    }),

    // PATCH: Reject return request
    rejectReturnRequest: builder.mutation<IApiResponse, { id: string }>({
      query: (id) => ({
        url: `/return-requests/reject/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["ReturnRequests"],
    }),
  }),
  overrideExisting: "throw",
});

export const {
  useGetReturnRequestQuery,
  useApproveReturnRequestMutation,
  useRejectReturnRequestMutation,
} = processReturnRequestApiSlice;
