import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse } from "@/shared";

export const deleteReturnRequestsApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // PATCH: Delete multiple return requests (admin/superAdmin)
    deleteReturnRequests: builder.mutation<IApiResponse, { ids: string[] }>({
      query: (body) => ({
        url: "/return-requests/delete",
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["ReturnRequests"],
    }),
  }),
  overrideExisting: "throw",
});

export const { useDeleteReturnRequestsMutation } =
  deleteReturnRequestsApiSlice;
