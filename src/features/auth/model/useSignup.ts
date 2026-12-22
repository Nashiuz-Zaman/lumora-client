"use client";

import { showToast } from "@/shared/lib/utils";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import { useSignupCustomerMutation } from "../api/authApi";
import type { ISignupForm } from "./signup.types";
import type { UseFormSetError } from "react-hook-form";

export const useSignup = () => {
  const [signup, { isLoading: isSignupUserLoading }] =
    useSignupCustomerMutation();
  const router = useRouter();

  const signupUser = catchAsyncGeneral(
    async (args) => {
      const data = args?.data;
      const onSuccess = args?.onSucess;

      const res = await signup(data).unwrap();

      if (res?.success) {
        if (onSuccess && typeof onSuccess === "function") onSuccess();
        showToast({ message: res?.message });

        router.push(`/auth/confirmation-email-sent?email=${res?.data?.email}`);
      }
    },
    {
      handleError: "function",
      onError: (_, args, message) => {
        const setError = args?.setError as UseFormSetError<ISignupForm>;

        setError("root", {
          type: "manual",
          message: message,
        });
      },
    },
  );

  return {
    signupUser,
    isSignupUserLoading,
  };
};
