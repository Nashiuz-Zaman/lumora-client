export { AddressForm } from "./ui/AddressForm";
export { BasicInfoForm } from "./ui/BasicInfoForm";
export { PasswordForm } from "./ui/PasswordForm";
export {
  useUpdateCustomerBasicInfoMutation,
  useUpdateCustomerAddressMutation,
  useUpdateCustomerPasswordFromSettingsMutation,
} from "./api/customerSettingsApi";
export type { TBasicInfoFormValues } from "./api/customer-settings.types";
