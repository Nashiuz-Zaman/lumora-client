import type { TCurrentUserResponse } from "@/entities/user";
import { syncCurrentUserCache } from "@/entities/user";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { ILocalLoginRequest } from "./loginApi.types";

// ----------
// API Slice
// ----------
export const loginApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    localLogin: builder.mutation<TCurrentUserResponse, ILocalLoginRequest>({
      query: (data) => ({
        url: "/auth/login/local",
        method: "POST",
        data,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        await syncCurrentUserCache(dispatch, queryFulfilled);
      },
      invalidatesTags: ["Cart"],
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Hooks
// ----------
export const { useLocalLoginMutation } = loginApiSlice;
