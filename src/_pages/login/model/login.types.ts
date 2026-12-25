import type { IUser } from "@/entities/user";

export interface ILoginForm {
  email: IUser["email"];
  password: string;
}

export type TLoginForm = ILoginForm;
