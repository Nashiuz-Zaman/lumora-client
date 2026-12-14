export {
  useGetCustomerProfileDataQuery,
  useGetCustomerListQuery,
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
  useDeleteCustomersMutation,
  useSignupCustomerMutation,
  useUpdateCustomerAddressMutation,
  useUpdateCustomerBasicInfoMutation,
  useUpdateCustomerPasswordFromSettingsMutation,
} from "./api/customerApi";
export type { TBasicInfoFormValues } from "./api/customer.types";
