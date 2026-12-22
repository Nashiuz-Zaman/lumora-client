"use client";

import type { ReactNode } from "react";
import {
  AuthUserContext,
  UserRoles,
  useGetCurrentUserQuery,
} from "@/entities/user";
import type { IAuthUserContext } from "@/entities/user";

export const AuthUserProvider = ({ children }: { children: ReactNode }) => {
  // Let RTK Query be the single source of truth
  const { data, isLoading, isError } = useGetCurrentUserQuery(undefined, {
    refetchOnReconnect: true,
  });

  const user = !isError && data?.data?.user ? data.data.user : null;

  const role = user?.role?.name;
  const isCustomer = role === UserRoles.customer;
  const isAdmin = role === UserRoles.admin;
  const isSuperAdmin = role === UserRoles.superAdmin;

  const value: IAuthUserContext = {
    user,
    isLoading: isLoading,
    role,
    isAdmin,
    isCustomer,
    isSuperAdmin,
  };

  return <AuthUserContext value={value}>{children}</AuthUserContext>;
};
