"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";
import { IPaymentQueriesParams } from "@/features/manage-transactions";
import type { IPayment } from "@/entities/payment";

export const PaymentsTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<IPaymentQueriesParams, IPayment>) => {
  return (
    <ParamsFilterForm
      params={params}
      setParams={setParams}
      onSubmit={onSubmit}
      sortOptions={sortOptions}
      showStatusFilter={false}
      roleLabel="Payment"
      className={className}
    />
  );
};
