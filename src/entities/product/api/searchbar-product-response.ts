import type { IProduct } from "../model/types";

export interface ISearchbarResultProduct {
  title: IProduct["title"];
  defaultImage: IProduct["defaultImage"];
  slug: IProduct["slug"];
}
