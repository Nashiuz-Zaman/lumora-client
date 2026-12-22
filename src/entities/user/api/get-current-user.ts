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
