import type { IApiResponse } from "@/shared";
import type { ICustomerAddress } from "@/entities/customer";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { TBasicInfoFormValues } from "./customer-settings.types";

export const customerSettingsApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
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
  }),
  overrideExisting: "throw",
});

export const {
  useUpdateCustomerBasicInfoMutation,
  useUpdateCustomerAddressMutation,
  useUpdateCustomerPasswordFromSettingsMutation,
} = customerSettingsApiSlice;
