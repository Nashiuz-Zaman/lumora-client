import type { IApiResponse } from "@/shared";
import type { IProductCollectionsByPage } from "../model/types";
import { catchAsyncServer } from "@/shared/lib/utils";
import { getBaseApiUrl } from "@/shared/api/getBaseApiUrl";

export const fetchAllProductCollections = catchAsyncServer(async () => {
  const apiUrl = getBaseApiUrl();
  const res = await fetch(`${apiUrl}/product-collections`);

  if (!res.ok) throw new Error("Failed to fetch product collections");

  return (await res.json()) as IApiResponse<{
    collections: IProductCollectionsByPage[];
  }>;
});
