import { TProductStatusValue } from "../config/constants";
import { TImage } from "@/shared";

// ---------------------------------------------------------
// VARIANT MODEL
// Represents a single product variant with price, stock, etc.
// ---------------------------------------------------------
export interface IVariant {
  _id?: string;
  sku: string;
  stock: number;
  price: number;
  oldPrice?: number;
  discountPercentage?: number;
  [key: string]: unknown;
}

// ---------------------------------------------------------
// VIDEO MODEL
// Represents a product-related video
// ---------------------------------------------------------
export interface IVideo {
  _id?: string;
  url: string;
}

// ---------------------------------------------------------
// PRODUCT MODEL
// Core product data including variants, media, and metadata
// ---------------------------------------------------------
export interface IProduct {
  _id?: string;
  slug: string;
  title: string;
  subtitle: string;
  defaultPrice: number;
  defaultOldPrice: number;
  defaultImage: string;
  totalStock: number;
  brand: string;
  variants: IVariant[];
  videos: IVideo[];
  images?: TImage[];
  warrantyAndSupport: string;
  aboutProduct: string;
  status: TProductStatusValue;
  specifications: { key: string; value: string }[];
  seoTitle?: string;
  seoDescription?: string;
  metaKeywords?: string;
  tags?: string;
  canonicalUrl?: string;
  topCategory?: string;
  subCategory?: string;
  createdAt?: string;
  updatedAt?: string;
  totalVariants?: number;
}

// ---------------------------------------------------------
// PRODUCT FORM PROPS
// Props for create/edit product forms
// ---------------------------------------------------------
export interface IProductFormProps {
  mode?: "create" | "edit";
  product?: IProduct;
}

export interface ISearchProductQueriesForm {
  page: number;
  sort: string;
  search: string;
  subCategory: Record<string, boolean>;
  brand: Record<string, boolean>;
  priceMin: number;
  priceMax: number;
}
