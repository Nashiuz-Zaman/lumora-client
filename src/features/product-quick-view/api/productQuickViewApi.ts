import { baseApiSlice } from "@/shared/api/baseApi";
import type { IApiResponse } from "@/shared";
import type { IProductWithFullReviewsStats } from "@/entities/review";

export const productQuickViewApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProductForCustomer: builder.query<
      IApiResponse<Partial<IProductWithFullReviewsStats>>,
      {
        slug: string;
        limitFields?: string;
        populate?: string;
        reviewStats?: boolean;
      }
    >({
      query: ({ slug, limitFields, populate, reviewStats }) => ({
        url: `/products/${slug}/customer`,
        method: "GET",
        params: {
          ...(limitFields && { limitFields }),
          ...(populate && { populate }),
          ...(reviewStats && { reviewStats: true }),
        },
      }),
      keepUnusedDataFor: 60,
    }),
  }),
  overrideExisting: "throw",
});

export const {
  useGetProductForCustomerQuery,
  useLazyGetProductForCustomerQuery,
} = productQuickViewApiSlice;
