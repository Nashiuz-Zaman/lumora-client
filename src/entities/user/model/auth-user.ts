"use client";

import { createContext, useContext } from "react";
import type { IUserPopulated } from "./user";

export interface IAuthUserContext {
  user: Partial<IUserPopulated> | null;
  isLoading: boolean;
  role?: string;
  isAdmin: boolean;
  isCustomer: boolean;
  isSuperAdmin: boolean;
}

export const AuthUserContext = createContext<IAuthUserContext | null>(null);

export const useAuthUserState = (): IAuthUserContext => {
  const context = useContext(AuthUserContext);

  if (!context) {
    throw new Error(
      "useAuthUserState must be used within an <AuthUserProvider>",
    );
  }

  return context;
};
