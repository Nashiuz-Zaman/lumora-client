import type { ICategoryTreeItem } from "@/entities/category";
import type { ISearchProductQueriesForm } from "@/entities/product";
import type { UseFormSetValue } from "react-hook-form";

export interface ISearchFiltersProps {
  categories: ICategoryTreeItem[];
  brands: string[];
  watchedValues: ISearchProductQueriesForm;
  setValue: UseFormSetValue<ISearchProductQueriesForm>;
  handleSubmit: (event?: React.FormEvent<HTMLFormElement>) => void;
}
