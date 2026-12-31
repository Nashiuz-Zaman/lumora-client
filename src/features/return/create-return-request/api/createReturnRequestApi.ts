import { baseApiSlice } from "@/shared/api/baseApi";

export const createReturnRequestApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // POST: Submit return request
    createReturnRequest: builder.mutation({
      query: (formData) => ({
        url: "/return-requests",
        method: "POST",
        data: formData,
      }),
    }),
  }),
});

export const { useCreateReturnRequestMutation } = createReturnRequestApiSlice;
