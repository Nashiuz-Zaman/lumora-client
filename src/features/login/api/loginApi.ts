import type { IApiResponse } from "@/shared";
import type { IGoogleUser, IUserPopulated } from "@/entities/user";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { TAppDispatch } from "@/_app";
import type { ILocalLoginRequest, TApiUserResponse } from "./loginApi.types";

// ----------
// Cache Seeder
// ----------
const seedCurrentUser = (
  dispatch: TAppDispatch,
  user: Partial<IUserPopulated>,
) => {
  dispatch(
    loginApiSlice.util.upsertQueryData("getCurrentUser", undefined, {
      success: true,
      status: "success",
      data: { user },
    }),
  );
};

// ----------
// Shared login cache handler
// ----------
const handleLoginSuccess = async (
  _arg: unknown,
  {
    dispatch,
    queryFulfilled,
  }: {
    dispatch: TAppDispatch;
    queryFulfilled: Promise<{ data: IApiResponse }>;
  },
) => {
  try {
    const { data } = await queryFulfilled;

    const user = data?.data?.user;

    if (user) {
      seedCurrentUser(dispatch, user);
    }
  } catch (err) {
    console.log("Auth cache sync failed:", err);
  }
};

// ----------
// API Slice
// ----------
export const loginApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    localLogin: builder.mutation<TApiUserResponse, ILocalLoginRequest>({
      query: (data) => ({
        url: "/auth/login/local",
        method: "POST",
        data,
      }),

      onQueryStarted: handleLoginSuccess,
      invalidatesTags: ["Cart"],
    }),

    socialLogin: builder.mutation<TApiUserResponse, IGoogleUser>({
      query: (data) => ({
        url: "/auth/login/social",
        method: "POST",
        data,
      }),

      onQueryStarted: handleLoginSuccess,
      invalidatesTags: ["Cart"],
    }),

    getCurrentUser: builder.query<TApiUserResponse, void>({
      query: () => ({
        url: "/auth/me",
        method: "GET",
      }),
      providesTags: ["User"],
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Hooks
// ----------
export const {
  useLocalLoginMutation,
  useSocialLoginMutation,
  useGetCurrentUserQuery,
} = loginApiSlice;
