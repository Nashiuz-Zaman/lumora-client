import type { IApiResponse } from "@/shared";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { ISignupRequest } from "./signupApi.types";

// ----------
// API Slice
// ----------
export const signupApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signupCustomer: builder.mutation<
      IApiResponse<{ email: string }>,
      ISignupRequest
    >({
      query: (data) => ({
        url: "/customers/",
        method: "POST",
        data,
      }),
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Hooks
// ----------
export const { useSignupCustomerMutation } = signupApiSlice;
