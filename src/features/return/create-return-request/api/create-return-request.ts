import type { TReturnReason } from "@/entities/returns";
import type { IApiResponse } from "@/shared/api";
import { baseApiSlice } from "@/shared/api";

export interface ICreateReturnRequestPayload {
  orderId: string;
  reason: TReturnReason;
  description: string;
  invoice: string;
  files: string[];
}

export const createReturnRequestApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // POST: Submit return request
    createReturnRequest: builder.mutation<
      IApiResponse,
      ICreateReturnRequestPayload
    >({
      query: (payload) => ({
        url: "/return-requests",
        method: "POST",
        data: payload,
      }),
    }),
  }),
});

export const { useCreateReturnRequestMutation } = createReturnRequestApiSlice;
