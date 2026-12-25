import type { IUser } from "@/entities/user";

export interface ISignupForm {
  email: IUser["email"];
  password: string;
  name: NonNullable<IUser["name"]>;
  confirmPassword: string;
}

export type TSignupForm = ISignupForm;
