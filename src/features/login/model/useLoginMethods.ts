"use client";

import { UserRoles } from "@/entities/user";
import type { IGoogleUser } from "@/entities/user";
import { showToast } from "@/shared/lib/utils";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import { useLocalLoginMutation, useSocialLoginMutation } from "../api/loginApi";
import type { ILocalLoginRequest } from "../api/loginApi.types";
import useFirebaseMethods from "./useFirebaseMethods";
import type { TLoginForm } from "./login.types";
import { UseFormSetError } from "react-hook-form";

export const useLoginMethods = () => {
  const [login, { isLoading: isLocalLoginLoading }] = useLocalLoginMutation();
  const [socialLogin, { isLoading: isSocialLoginLoading }] =
    useSocialLoginMutation();

  const router = useRouter();
  const { customer } = UserRoles;
  const { loginGoogle } = useFirebaseMethods();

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

  const loginWithGoogle = catchAsyncGeneral(async () => {
    const result = await loginGoogle();

    if (result.user) {
      const googleUser: IGoogleUser = {
        name: result.user.displayName!,
        email: result.user.email!,
        image: result.user.photoURL!,
      };

      const res = await socialLogin(googleUser).unwrap();

      if (res?.success) {
        const userData = res?.data?.user;

        showToast({ message: res.message });

        router.push(
          `/${userData?.role?.name === customer ? "customer" : "admin"}`,
        );
      }
    }
  });

  return {
    isLocalLoginLoading,
    isSocialLoginLoading,
    localLogin,
    loginWithGoogle,
  };
};
