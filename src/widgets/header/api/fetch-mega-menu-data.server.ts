import type { TMegaMenuItem } from "../model/types";
import type { IApiResponse } from "@/shared";
import { catchAsyncServer } from "@/shared/lib/utils";
import { getBaseApiUrl } from "@/shared/api/getBaseApiUrl";

export const fetchMegaMenuData = catchAsyncServer(async () => {
  const apiUrl = getBaseApiUrl();
  const res = await fetch(`${apiUrl}/products/mega-menu`, {
    next: {
      revalidate: 172800, // 2 days
    },
  });

  if (!res.ok) throw new Error("Failed to fetch mega menu data");

  return (await res.json()) as IApiResponse<TMegaMenuItem[]>;
});
