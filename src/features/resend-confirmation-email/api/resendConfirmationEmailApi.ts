import { baseApiSlice } from "@/shared/api";
import type { IApiResponse } from "@/shared/api";

interface IResendConfirmationEmailRequest {
  email: string;
}

interface IResendConfirmationEmailResponse {
  status: string;
}

export const resendConfirmationEmailApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    resendConfirmationEmail: builder.mutation<
      IApiResponse<IResendConfirmationEmailResponse>,
      IResendConfirmationEmailRequest
    >({
      query: ({ email }) => ({
        url: "/users/new-verification-email",
        method: "PATCH",
        body: { email },
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useResendConfirmationEmailMutation } =
  resendConfirmationEmailApi;
