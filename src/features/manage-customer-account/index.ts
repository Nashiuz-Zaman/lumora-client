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
export {
  setCustomerProfileData,
  setIsCustomerProfileLoading,
} from "./model/customerSlice";
export { default as customerReducer } from "./model/customerSlice";
