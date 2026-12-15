export type TImage = string | File;

export interface IMultipleResourceQueryParams {
  page: number;
  q: string;
  search: string;
}

export type TStringKeyOf<T> = Extract<keyof T, string>;

export type TSortOptions<K extends Record<string, any>> = {
  label: string;
  value: TStringKeyOf<K>;
}[];

export type TMakeSomeRequired<T, K extends keyof T> = Required<Pick<T, K>> &
  Partial<Omit<T, K>>;
