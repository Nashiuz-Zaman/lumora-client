"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";
import type { IOrderQueriesParams } from "@/entities/order";
import type { IOrder } from "@/entities/order";

export const OrdersTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<IOrderQueriesParams, IOrder>) => {
  return (
    <ParamsFilterForm
      params={params}
      setParams={setParams}
      onSubmit={onSubmit}
      sortOptions={sortOptions}
      showStatusFilter={false}
      roleLabel="Order"
      className={className}
    />
  );
};
