import type { BaseQueryApi } from "@reduxjs/toolkit/query";
import type { IApiResponse } from "@/shared";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { IUserPopulated } from "../model/user";

export type TCurrentUserResponse = IApiResponse<{
  user: Partial<IUserPopulated>;
}>;

export const currentUserApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentUser: builder.query<TCurrentUserResponse, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["User"],
    }),
  }),
  overrideExisting: "throw",
});

export const { useGetCurrentUserQuery } = currentUserApiSlice;

export const syncCurrentUserCache = async (
  dispatch: BaseQueryApi["dispatch"],
  queryFulfilled: Promise<{ data: TCurrentUserResponse }>,
) => {
  try {
    const { data } = await queryFulfilled;
    const user = data?.data?.user;

    if (user) {
      dispatch(
        currentUserApiSlice.util.upsertQueryData("getCurrentUser", undefined, {
          success: true,
          status: "success",
          data: { user },
        }),
      );
    }
  } catch (err) {
    console.log("Auth cache sync failed:", err);
  }
};
