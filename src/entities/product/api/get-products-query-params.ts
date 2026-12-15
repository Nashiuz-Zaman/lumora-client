export interface IGetProductsParams {
  page?: number;
  limit?: number;
  sort?: string;
  [key: string]: unknown;
}
