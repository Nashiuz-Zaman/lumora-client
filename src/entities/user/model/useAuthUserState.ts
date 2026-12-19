"use client";

import {
  AuthUserContext,
  IAuthUserContext,
} from "../../../_app/providers/authUserProvider";
import { useContext } from "react";

export const useAuthUserState = (): IAuthUserContext => {
  const context = useContext(AuthUserContext);

  if (!context) {
    throw new Error(
      "useAuthUserState must be used within an <AuthUserProvider>",
    );
  }

  return context;
};
