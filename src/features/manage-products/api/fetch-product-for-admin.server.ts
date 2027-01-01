import { cookies } from "next/headers";
import type { IApiResponse } from "@/shared/api";
import type { IProduct } from "@/entities/product";
import { catchAsyncServer } from "@/shared/lib";
import { getBaseApiUrl } from "@/shared/api";

export const fetchProductForAdmin = catchAsyncServer(
  async (productId: string) => {
    const apiUrl = getBaseApiUrl();
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; "); 

    const res = await fetch(`${apiUrl}/products/${productId}/admin`, {
      method: "GET",
      headers: {
        Cookie: cookieHeader, // forward cookies
      },
      credentials: "include",
    });

    if (!res.ok) throw new Error("Failed to fetch product data");

    return (await res.json()) as IApiResponse<IProduct>;
  }
);
