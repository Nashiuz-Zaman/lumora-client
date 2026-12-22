import type { ICategoryTreeItem } from "@/entities/category";
import type { UseFormSetValue } from "react-hook-form";

export interface ISearchProductQueriesForm {
  page: number;
  sort: string;
  search: string;
  subCategory: Record<string, boolean>;
  brand: Record<string, boolean>;
  priceMin: number;
  priceMax: number;
}

export interface ISearchFiltersProps {
  categories: ICategoryTreeItem[];
  brands: string[];
  watchedValues: ISearchProductQueriesForm;
  setValue: UseFormSetValue<ISearchProductQueriesForm>;
  handleSubmit: (event?: React.FormEvent<HTMLFormElement>) => void;
}
