import type { IGoogleUser, TCurrentUserResponse } from "@/entities/user";
import { syncCurrentUserCache } from "@/entities/user";
import { baseApiSlice } from "@/shared/api/baseApi";

export const socialLoginApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    socialLogin: builder.mutation<TCurrentUserResponse, IGoogleUser>({
      query: (data) => ({
        url: "/auth/login/social",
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

export const { useSocialLoginMutation } = socialLoginApiSlice;
