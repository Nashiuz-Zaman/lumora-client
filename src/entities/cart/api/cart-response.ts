import type { IApiResponse } from "@/shared/api";
import type { TPopulatedCart } from "../model/types";

export type TCartResponse = IApiResponse<{
  cart: TPopulatedCart;
}>;
