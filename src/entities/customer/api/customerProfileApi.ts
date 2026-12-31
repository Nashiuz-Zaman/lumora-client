import type { IApiResponse } from "@/shared";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { ICustomerProfile } from "../model/types";

export const customerProfileApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerProfileData: builder.query<
      IApiResponse<{ customerProfileData: ICustomerProfile }>,
      void
    >({
      query: () => ({
        url: "/customers/profile",
        method: "GET",
      }),
      providesTags: ["CustomerProfileData"],
    }),
  }),
  overrideExisting: "throw",
});

export const { useGetCustomerProfileDataQuery } = customerProfileApiSlice;
