"use client";

import { UserRoles } from "@/entities/user";
import type { IGoogleUser } from "@/entities/user";
import { loginGoogle } from "@/shared/auth";
import { catchAsyncGeneral, showToast } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import { useSocialLoginMutation } from "../api/socialLoginApi";

export const useSocialLogin = () => {
  const [socialLogin, { isLoading: isSocialLoginLoading }] =
    useSocialLoginMutation();
  const router = useRouter();
  const { customer } = UserRoles;

  const loginWithGoogle = catchAsyncGeneral(async () => {
    const result = await loginGoogle();

    if (!result.user) return;

    const googleUser: IGoogleUser = {
      name: result.user.displayName ?? "",
      email: result.user.email ?? "",
      image: result.user.photoURL ?? "",
    };

    const res = await socialLogin(googleUser).unwrap();

    if (res?.success) {
      const userData = res?.data?.user;

      showToast({ message: res.message });

      router.push(`/${userData?.role?.name === customer ? "customer" : "admin"}`);
    }
  });

  return {
    loginWithGoogle,
    isSocialLoginLoading,
  };
};
