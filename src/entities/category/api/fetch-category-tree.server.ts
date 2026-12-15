import type { IApiResponse } from "@/shared";
import type { ICategoryTreeItem } from "../model/types";
import { catchAsyncServer } from "@/shared/lib/utils";
import { getBaseApiUrl } from "@/shared/api/getBaseApiUrl";

export const fetchCategoryTree = catchAsyncServer(async () => {
  const apiUrl = getBaseApiUrl();
  const res = await fetch(`${apiUrl}/categories/tree`, {
    next: {
      revalidate: 172800, // 2 days
    },
  });

  if (!res.ok) throw new Error("Failed to fetch category tree");

  const apiResponse: IApiResponse<{ categoryTree: ICategoryTreeItem[] }> =
    await res.json();

  return apiResponse?.data;
});
