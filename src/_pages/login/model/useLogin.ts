"use client";

import { UserRoles } from "@/entities/user";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import type { UseFormSetError } from "react-hook-form";
import { useLocalLoginMutation } from "../api/loginApi";
import type { ILocalLoginRequest } from "../api/loginApi.types";
import type { TLoginForm } from "./login.types";

export const useLogin = () => {
  const [login, { isLoading: isLocalLoginLoading }] = useLocalLoginMutation();

  const router = useRouter();
  const { customer } = UserRoles;

  const localLogin = catchAsyncGeneral(
    async (args) => {
      const data = args?.data as ILocalLoginRequest;
      const onSuccess = args?.onSuccess;

      const res = await login(data).unwrap();

      if (res?.success) {
        const userData = res?.data?.user;
        if (onSuccess && typeof onSuccess === "function") onSuccess();

        showToast({ message: res?.message });

        router.push(
          `/${userData?.role?.name === customer ? "customer" : "admin"}`,
        );
      }
    },
    {
      handleError: "function",
      onError: (_, args, message) => {
        const setError = args?.setError as UseFormSetError<TLoginForm>;

        setError("root", {
          type: "manual",
          message: message,
        });
      },
    },
  );

  return {
    isLocalLoginLoading,
    localLogin,
  };
};
