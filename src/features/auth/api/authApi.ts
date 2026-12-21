import type { IApiResponse } from "@/shared";
import type { IGoogleUser, IUserPopulated, TCurrentUserResponse } from "@/entities/user";
import { currentUserApiSlice } from "@/entities/user";
import { baseApiSlice } from "@/shared/api/baseApi";

interface ILocalLoginRequest {
  email: string;
  password: string;
}

interface ISignupRequest {
  email: string;
  password: string;
  name: string;
}

const syncCurrentUser = async (
  queryFulfilled: Promise<{ data: TCurrentUserResponse }>,
  seed: (user: Partial<IUserPopulated>) => void,
) => {
  try {
    const { data } = await queryFulfilled;

    const user = data?.data?.user;

    if (user) {
      seed(user);
    }
  } catch (err) {
    console.log("Auth cache sync failed:", err);
  }
};

export const authApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    localLogin: builder.mutation<TCurrentUserResponse, ILocalLoginRequest>({
      query: (data) => ({
        url: "/auth/login/local",
        method: "POST",
        data,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        await syncCurrentUser(queryFulfilled, (user) => {
          dispatch(
            currentUserApiSlice.util.upsertQueryData("getCurrentUser", undefined, {
              success: true,
              status: "success",
              data: { user },
            }),
          );
        });
      },
      invalidatesTags: ["Cart"],
    }),

    socialLogin: builder.mutation<TCurrentUserResponse, IGoogleUser>({
      query: (data) => ({
        url: "/auth/login/social",
        method: "POST",
        data,
      }),

      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        await syncCurrentUser(queryFulfilled, (user) => {
          dispatch(
            currentUserApiSlice.util.upsertQueryData("getCurrentUser", undefined, {
              success: true,
              status: "success",
              data: { user },
            }),
          );
        });
      },
      invalidatesTags: ["Cart"],
    }),

    signupCustomer: builder.mutation<IApiResponse<{ email: string }>, ISignupRequest>({
      query: (data) => ({
        url: "/customers/",
        method: "POST",
        data,
      }),
    }),
  }),
  overrideExisting: "throw",
});

export const {
  useLocalLoginMutation,
  useSocialLoginMutation,
  useSignupCustomerMutation,
} = authApiSlice;

export type { ILocalLoginRequest, ISignupRequest };
