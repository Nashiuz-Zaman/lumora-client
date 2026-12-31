"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";

import type { IReturnRequestQueriesParams } from "@/features/return/manage-return-requests";
import type { IReturnRequest } from "@/entities/return-request";

export const ReturnsTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<IReturnRequestQueriesParams, IReturnRequest>) => {
  return (
    <ParamsFilterForm
      params={params}
      setParams={setParams}
      onSubmit={onSubmit}
      sortOptions={sortOptions}
      showStatusFilter={false}
      roleLabel="Return Request"
      className={className}
    />
  );
};
