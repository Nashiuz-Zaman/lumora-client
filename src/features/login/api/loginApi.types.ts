import type { IUserPopulated } from "@/entities/user";
import type { IApiResponse } from "@/shared";

export interface ILocalLoginRequest {
  email: string;
  password: string;
}

export type TApiUserResponse = IApiResponse<{
  user: Partial<IUserPopulated>;
}>;
