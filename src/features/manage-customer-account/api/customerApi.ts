import type { IApiResponse } from "@/shared";
import type { ICustomerAddress, ICustomerProfile, TPaginatedCustomers } from "@/entities/customer";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { TBasicInfoFormValues } from "./customer.types";
import type { IAuthFormSignup } from "@/features/authentication";

export const customerApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signupCustomer: builder.mutation<
      IApiResponse<{ email: string }>,
      IAuthFormSignup
    >({
      query: (data) => ({
        url: "/customers/",
        method: "POST",
        data,
      }),
    }),

    getCustomerProfileData: builder.query<
      IApiResponse<{ customerProfileData: ICustomerProfile }>,
      undefined
    >({
      query: () => ({
        url: `/customers/profile`,
        method: "GET",
      }),
      providesTags: ["CustomerProfileData"],
    }),

    updateCustomerBasicInfo: builder.mutation<
      IApiResponse,
      TBasicInfoFormValues
    >({
      query: (data) => ({
        url: "/customers/basic-info",
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["CustomerProfileData"],
    }),

    updateCustomerAddress: builder.mutation<
      IApiResponse,
      { type: "billing" | "shipping"; addressData: ICustomerAddress }
    >({
      query: ({ type, addressData }) => ({
        url:
          type === "billing"
            ? "/customers/billing-address"
            : "/customers/shipping-address",
        method: "PATCH",
        data: addressData,
      }),
      invalidatesTags: ["CustomerProfileData"],
    }),

    updateCustomerPasswordFromSettings: builder.mutation<
      IApiResponse,
      { currentPassword: string; newPassword: string }
    >({
      query: (data) => ({
        url: "/customers/settings/change-password",
        method: "PATCH",
        data,
      }),
    }),

    getCustomerList: builder.query<
      IApiResponse<TPaginatedCustomers>,
      Record<string, any> | void
    >({
      query: (params) => ({
        url: "/customers",
        method: "GET",
        params,
      }),
    }),

    // ----------------------------- Block Customers -----------------------------
    blockCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/block",
        method: "PATCH",
        data,
      }),
    }),

    // ----------------------------- Unblock Customers -----------------------------
    unblockCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/unblock",
        method: "PATCH",
        data,
      }),
    }),

    // ----------------------------- Delete Customers -----------------------------
    deleteCustomers: builder.mutation<IApiResponse, { _ids: string[] }>({
      query: (data) => ({
        url: "/customers/delete",
        method: "PATCH",
        data,
      }),
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Exports
// ----------
export const {
  useGetCustomerProfileDataQuery,
  useUpdateCustomerBasicInfoMutation,
  useUpdateCustomerAddressMutation,
  useUpdateCustomerPasswordFromSettingsMutation,
  useSignupCustomerMutation,
  useGetCustomerListQuery,
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
  useDeleteCustomersMutation,
} = customerApiSlice;
