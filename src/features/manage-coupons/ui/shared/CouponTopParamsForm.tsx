"use client";

import { IParamsFilterFormProps, ParamsFilterForm } from "@/shared/ui/ParamsFilterForm";
import { ICouponQueriesParams } from "@/features/manage-coupons";
import type { ICoupon } from "@/entities/coupon";

export const CouponTopParamsForm = ({
  params,
  setParams,
  onSubmit,
  sortOptions,
  className,
}: IParamsFilterFormProps<ICouponQueriesParams, ICoupon>) => {
  return (
    <ParamsFilterForm
      params={params}
      setParams={setParams}
      onSubmit={onSubmit}
      sortOptions={sortOptions}
      showStatusFilter={false}
      roleLabel="Coupon"
      className={className}
    />
  );
};
