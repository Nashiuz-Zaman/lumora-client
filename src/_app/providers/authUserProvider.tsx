"use client";

import { createContext, ReactNode } from "react";
import { UserRoles } from "@/entities/user";
import { useGetCurrentUserQuery } from "@/features/login";
import type { IUserPopulated } from "@/entities/user";

export interface IAuthUserContext {
  user: Partial<IUserPopulated> | null;
  isLoading: boolean;
  role?: string;
  isAdmin: boolean;
  isCustomer: boolean;
  isSuperAdmin: boolean;
}

export const AuthUserContext = createContext<IAuthUserContext | null>(null);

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
