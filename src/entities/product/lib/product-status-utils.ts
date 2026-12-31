import { ProductStatus } from "../config/constants";

export const getProductStatusTextColor = (code: number): string => {
  switch (code) {
    case ProductStatus.Active:
      return "text-green-600";
    case ProductStatus.Draft:
      return "text-yellow-600";
    case ProductStatus.Deleted:
      return "text-red-500";
    default:
      return "text-zinc-600";
  }
};
