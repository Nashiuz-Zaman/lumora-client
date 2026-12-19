import type { ISignupForm } from "../model/signup.types";

export interface ISignupRequest {
  email: ISignupForm["email"];
  password: ISignupForm["password"];
  name: ISignupForm["name"];
}
