import { TUserStatusValue } from "../config/constants";
import { IRole } from "./role";
export interface IUserBasic {
  name: string;
  email: string;
  phone?: string;
}

// ---------------------------------------------------------
// USER MODEL
// ---------------------------------------------------------
export interface IUser extends IUserBasic {
  _id?: string;
  displayName?: string;
  image?: string;

  isVerified: boolean;
  status: TUserStatusValue;

  role: string | IRole;

  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

// ---------------------------------------------------------
// POPULATED USER
// ---------------------------------------------------------
export interface IUserPopulated extends IUser {
  role: IRole;
}

// ---------------------------------------------------------
// GOOGLE USER
// ---------------------------------------------------------
export interface IGoogleUser {
  name: IUser["name"];
  email: IUser["email"];
  image: IUser["image"];
}
