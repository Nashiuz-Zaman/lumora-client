"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { useGetCustomerProfileDataQuery } from "@/entities/customer";
import {
  AddressForm,
  BasicInfoForm,
  PasswordForm,
} from "@/features/manage-customer-settings";

export const CustomerSettingsPage = () => {
  const { data } = useGetCustomerProfileDataQuery();
  const customerProfileData = data?.data?.customerProfileData;

  if (!customerProfileData) return null;

  return (
    <InnerContainer className="py-10">
      <BasicInfoForm className="mb-10" data={customerProfileData} />

      <div className="flex flex-col 2md:flex-row gap-5 mb-10">
        <AddressForm
          id="billing-address"
          type="billing"
          data={customerProfileData.billingAddress}
          headingText="Billing Address"
        />
        <AddressForm
          id="shipping-address"
          type="shipping"
          data={customerProfileData.shippingAddress}
          headingText="Shipping Address"
        />
      </div>

      <PasswordForm />
    </InnerContainer>
  );
};
