import type { IApiResponse, TQueryDataWithQueryMeta } from "@/shared";
import { baseApiSlice } from "@/shared/api/baseApi";
import type { TPopulatedProductInCollection } from "@/entities/product-collection";

export const productCollectionApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all collections
    getAllProductCollections: builder.query<
      IApiResponse<{ collections: { slug: string; title: string }[] }>,
      void
    >({
      query: () => ({
        url: "/product-collections",
        method: "GET",
      }),
      providesTags: ["ProductCollectionsAdmin"],
    }),

    // Get products in a collection
    getProductsFromProductCollection: builder.query<
      IApiResponse<
        TQueryDataWithQueryMeta<{
          products: TPopulatedProductInCollection[];
        }>
      >,
      { slug: string; params?: Record<string, any> }
    >({
      query: ({ slug, params }) => ({
        url: `/products/product-collection/${slug}`,
        method: "GET",
        params,
      }),
      keepUnusedDataFor: 60,
    }),

    // Add products
    addProductsToProductCollection: builder.mutation<
      IApiResponse,
      { slug: string; productIds: string[] }
    >({
      query: ({ slug, productIds }) => ({
        url: `/product-collections/${slug}/add`,
        method: "PATCH",
        data: { productIds },
      }),
    }),

    // Remove products
    removeProductsFromProductCollection: builder.mutation<
      IApiResponse,
      { slug: string; productIds: string[] }
    >({
      query: ({ slug, productIds }) => ({
        url: `/product-collections/${slug}/remove`,
        method: "PATCH",
        data: { productIds },
      }),
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Exports
// ----------
export const {
  useGetAllProductCollectionsQuery,
  useGetProductsFromProductCollectionQuery,
  useAddProductsToProductCollectionMutation,
  useRemoveProductsFromProductCollectionMutation,
} = productCollectionApi;
