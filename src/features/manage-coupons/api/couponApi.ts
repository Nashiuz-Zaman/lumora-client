import type { IUseCouponQueriesArgs } from "../model/useCouponQueries";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import type { ICoupon } from "@/entities/coupon";

export const couponApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCoupons: builder.query<
      IApiResponse<TQueryDataWithQueryMeta<{ coupons: ICoupon[] }>>,
      IUseCouponQueriesArgs
    >({
      query: (params) => ({
        url: "/coupons",
        method: "GET",
        params,
      }),
      providesTags: ["Coupons"],
    }),

    createCoupon: builder.mutation<IApiResponse, Partial<ICoupon>>({
      query: (data) => ({
        url: "/coupons",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Coupons"],
    }),

    expireCoupon: builder.mutation<IApiResponse, { ids: string[] }>({
      query: (data) => ({
        url: `/coupons/expire`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Coupons"],
    }),

    deleteCoupons: builder.mutation<IApiResponse, { ids: string[] }>({
      query: (data) => ({
        url: `/coupons/delete`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["Coupons"],
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Exports
// ----------
export const {
  useGetCouponsQuery,
  useCreateCouponMutation,
  useExpireCouponMutation,
  useDeleteCouponsMutation,
} = couponApiSlice;
