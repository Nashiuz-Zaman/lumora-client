"use client";

import { useRouter } from "next/navigation";
import { useLogoutMutation } from "../api/logoutApi";
import { showToast } from "@/shared/lib";
import { catchAsyncGeneral } from "@/shared/lib";

export const useLogout = () => {
  const [logoutTrigger, { isLoading: isLogoutLoading }] = useLogoutMutation();
  const router = useRouter();

  const logout = catchAsyncGeneral(async () => {
    const res = await logoutTrigger().unwrap();

    if (res.status === "success") {
      router.replace("/");
      showToast({ message: "Signed Out", position: "top-center" });
    }
  });

  return {
    isLogoutLoading,
    logout,
  };
};
