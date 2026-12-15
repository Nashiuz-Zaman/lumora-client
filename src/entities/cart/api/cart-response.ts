import type { IApiResponse } from "@/shared";
import type { TPopulatedCart } from "../model/types";

export type TCartResponse = IApiResponse<{
  cart: TPopulatedCart;
}>;
