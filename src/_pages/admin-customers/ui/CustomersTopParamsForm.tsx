"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";
import { ICustomerQueriesParams } from "@/features/manage-customers";
import type { IPaginatedCustomer } from "@/entities/customer";

export const CustomersTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<ICustomerQueriesParams, IPaginatedCustomer>) => {
  return (
    <ParamsFilterForm
      params={params}
      setParams={setParams}
      onSubmit={onSubmit}
      sortOptions={sortOptions}
      showStatusFilter={false}
      roleLabel="Customer"
      className={className}
    />
  );
};
