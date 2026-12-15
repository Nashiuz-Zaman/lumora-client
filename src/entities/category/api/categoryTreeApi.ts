import type { ICategoryTreeItem } from "../model/types";
import { baseApiSlice } from "@/shared/api/baseApi";

const categoryTreeApi = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategoryTree: builder.query<ICategoryTreeItem[], void>({
      query: () => ({
        url: "/categories/tree",
        method: "GET",
      }),
      providesTags: ["CategoryTree"],
      transformResponse: (response: {
        status: string;
        success: boolean;
        data: { categoryTree: ICategoryTreeItem[] };
      }) => response.data.categoryTree,
    }),
  }),
  overrideExisting: false,
});

export const { useGetCategoryTreeQuery } = categoryTreeApi;
