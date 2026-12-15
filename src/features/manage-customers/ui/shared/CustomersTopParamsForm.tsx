"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";
import { ICustomerQueriesParams } from "@/features/manage-customers";
import type { IOrder } from "@/entities/order";

export const CustomersTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<ICustomerQueriesParams, IOrder>) => {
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
