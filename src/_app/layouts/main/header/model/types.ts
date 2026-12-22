import type { ICategoryTreeItem } from "@/entities/category";
import type { TProductWithMinimalReviewStats } from "@/entities/product";

export type TMegaMenuItem = ICategoryTreeItem & {
  featuredProducts?: TProductWithMinimalReviewStats[];
};

export interface IMegaMenuProps {
  categories: TMegaMenuItem[];
}
