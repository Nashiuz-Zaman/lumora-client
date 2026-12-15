export { ActiveCustomersMain } from "./ui/customers/active/ActiveCustomersMain";
export { BlockedCustomersMain } from "./ui/customers/blocked/BlockedCustomersMain";
export {
  useBlockCustomersMutation,
  useUnblockCustomersMutation,
} from "@/features/manage-customer-account";
export { useGetCustomerListQuery } from "@/features/manage-customer-account";
export { useCustomersQueries } from "./model/useCustomersQueries";
export type {
  ICustomerQueriesParams,
  IUseCustomersQueriesArgs,
  TCustomerStatusValue,
} from "./model/useCustomersQueries";
